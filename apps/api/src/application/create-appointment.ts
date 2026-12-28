import { randomUUID } from 'node:crypto';
import type { Appointment } from '../domain/appointment.js';
import type { AppointmentRepository } from '../domain/appointment-repository.js';

export interface CreateAppointmentCommand {
  patientName: string;
  medicalRecordNumber: string;
  scheduledAt: string;
  responsible: string;
  notes?: string;
}

export class CreateAppointmentUseCase {
  constructor(private readonly appointmentRepository: AppointmentRepository) {}

  async execute(command: CreateAppointmentCommand): Promise<Appointment> {
    const appointment: Appointment = {
      id: randomUUID(),
      patientName: command.patientName,
      medicalRecordNumber: command.medicalRecordNumber,
      scheduledAt: new Date(command.scheduledAt).toISOString(),
      responsible: command.responsible,
      notes: command.notes ?? '',
      createdAt: new Date().toISOString(),
    };

    return this.appointmentRepository.create(appointment);
  }
}
