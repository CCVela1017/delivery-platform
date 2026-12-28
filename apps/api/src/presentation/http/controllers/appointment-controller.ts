import type { Request, Response } from 'express';
import type { CreateAppointmentUseCase } from '../../../application/create-appointment.js';
import type { ListAppointmentsUseCase } from '../../../application/list-appointments.js';
import type { CreateAppointmentPayload } from '../validation/appointment-schema.js';

export interface AppointmentControllerDependencies {
  createAppointment: CreateAppointmentUseCase;
  listAppointments: ListAppointmentsUseCase;
}

export function createAppointmentController({
  createAppointment,
  listAppointments,
}: AppointmentControllerDependencies) {
  return {
    list: async (_request: Request, response: Response): Promise<void> => {
      const appointments = await listAppointments.execute();
      response.status(200).json({ data: appointments });
    },

    create: async (request: Request, response: Response): Promise<void> => {
      const payload = request.body as CreateAppointmentPayload;
      const appointment = await createAppointment.execute(payload);

      response.status(201).json({ data: appointment });
    },
  };
}

export type AppointmentController = ReturnType<typeof createAppointmentController>;
