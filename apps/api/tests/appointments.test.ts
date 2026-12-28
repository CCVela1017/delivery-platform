import assert from 'node:assert/strict';
import type { Server } from 'node:http';
import { after, before, describe, it } from 'node:test';
import { InMemoryAppointmentRepository } from '../src/infrastructure/repositories/in-memory-appointment-repository.js';
import { createApp } from '../src/presentation/http/app.js';

const validPayload = {
  patientName: 'Maria Gonzalez',
  medicalRecordNumber: 'EXP-2026-001',
  scheduledAt: '2026-12-20T10:30:00-06:00',
  responsible: 'Dr. Ana Lopez',
  notes: 'Follow-up consultation.',
};

describe('appointments API', () => {
  let server: Server;
  let baseUrl: string;

  before(async () => {
    const repository = new InMemoryAppointmentRepository();
    const app = createApp({
      appointmentRepository: repository,
      allowedOrigins: ['http://localhost:5173'],
      systemInfo: {
        serviceName: 'appointments-api',
        version: '1.0.0',
        environment: 'test',
      },
    });

    server = await new Promise<Server>((resolve) => {
      const startedServer = app.listen(0, () => resolve(startedServer));
    });

    const address = server.address();
    assert(address && typeof address === 'object');
    baseUrl = `http://127.0.0.1:${address.port}`;
  });

  after(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => (error ? reject(error) : resolve()));
    });
  });

  it('exposes a health probe', async () => {
    const response = await fetch(`${baseUrl}/health`);
    const body = (await response.json()) as Record<string, unknown>;

    assert.equal(response.status, 200);
    assert.equal(body.status, 'ok');
    assert.equal(body.service, 'appointments-api');
  });

  it('exposes version metadata', async () => {
    const response = await fetch(`${baseUrl}/version`);
    const body = (await response.json()) as Record<string, unknown>;

    assert.equal(response.status, 200);
    assert.equal(body.version, '1.0.0');
    assert.equal(body.environment, 'test');
  });

  it('creates and lists appointments ordered by schedule', async () => {
    const laterResponse = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...validPayload, scheduledAt: '2026-12-22T09:00:00Z' }),
    });
    assert.equal(laterResponse.status, 201);

    const earlierResponse = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validPayload),
    });
    assert.equal(earlierResponse.status, 201);

    const created = (await earlierResponse.json()) as {
      data: { id: string; patientName: string; scheduledAt: string };
    };
    assert.ok(created.data.id);
    assert.equal(created.data.patientName, validPayload.patientName);
    assert.equal(created.data.scheduledAt, '2026-12-20T16:30:00.000Z');

    const listResponse = await fetch(`${baseUrl}/api/appointments`);
    const list = (await listResponse.json()) as {
      data: Array<{ patientName: string }>;
    };

    assert.equal(listResponse.status, 200);
    assert.equal(list.data.length, 2);
    assert.equal(list.data[0]?.patientName, validPayload.patientName);
  });

  it('rejects invalid appointment payloads', async () => {
    const response = await fetch(`${baseUrl}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        patientName: '',
        medicalRecordNumber: '',
        scheduledAt: 'not-a-date',
        responsible: '',
      }),
    });

    const body = (await response.json()) as {
      error: { code: string; details: Array<{ path: string }> };
    };

    assert.equal(response.status, 400);
    assert.equal(body.error.code, 'VALIDATION_ERROR');
    assert.ok(body.error.details.some((detail) => detail.path === 'patientName'));
  });

  it('returns an error envelope for unknown routes', async () => {
    const response = await fetch(`${baseUrl}/api/unknown`);
    const body = (await response.json()) as { error: { code: string } };

    assert.equal(response.status, 404);
    assert.equal(body.error.code, 'ROUTE_NOT_FOUND');
  });
});
