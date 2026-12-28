import type { Appointment } from '../domain/appointment.js';
import type { AppointmentRepository } from '../domain/appointment-repository.js';

export class ListAppointmentsUseCase {
  constructor(private readonly appointmentRepository: AppointmentRepository) {}

  async execute(): Promise<Appointment[]> {
    const appointments = await this.appointmentRepository.findAll();

    return [...appointments].sort((first, second) => {
      const scheduledDifference =
        Date.parse(first.scheduledAt) - Date.parse(second.scheduledAt);
      if (scheduledDifference !== 0) {
        return scheduledDifference;
      }
      return Date.parse(first.createdAt) - Date.parse(second.createdAt);
    });
  }
}
