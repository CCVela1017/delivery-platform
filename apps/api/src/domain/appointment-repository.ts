import type { Appointment } from './appointment.js';

/**
 * Persistence port for appointments.
 *
 * Infrastructure adapters (in-memory, PostgreSQL, MongoDB, etc.) implement
 * this contract so the application layer stays independent of storage details.
 */
export interface AppointmentRepository {
  create(appointment: Appointment): Promise<Appointment>;
  findAll(): Promise<Appointment[]>;
}
