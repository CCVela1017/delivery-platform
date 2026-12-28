import type { Appointment } from '../../domain/appointment.js';
import type { AppointmentRepository } from '../../domain/appointment-repository.js';

/**
 * Development / single-instance adapter.
 *
 * Replace with a database-backed implementation of AppointmentRepository
 * when persistence is required. Data is intentionally lost on restart.
 */
export class InMemoryAppointmentRepository implements AppointmentRepository {
  private readonly appointments = new Map<string, Appointment>();

  async create(appointment: Appointment): Promise<Appointment> {
    this.appointments.set(appointment.id, appointment);
    return appointment;
  }

  async findAll(): Promise<Appointment[]> {
    return Array.from(this.appointments.values());
  }
}
