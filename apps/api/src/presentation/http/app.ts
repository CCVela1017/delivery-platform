import cors from 'cors';
import express, { type Express } from 'express';
import { CreateAppointmentUseCase } from '../../application/create-appointment.js';
import { ListAppointmentsUseCase } from '../../application/list-appointments.js';
import type { AppointmentRepository } from '../../domain/appointment-repository.js';
import { createAppointmentController } from './controllers/appointment-controller.js';
import { errorHandler } from './middleware/error-handler.js';
import { notFoundHandler } from './middleware/not-found.js';
import { createAppointmentRouter } from './routes/appointment-routes.js';
import { createSystemRouter, type SystemInfo } from './routes/system-routes.js';

export interface AppDependencies {
  appointmentRepository: AppointmentRepository;
  systemInfo: SystemInfo;
  allowedOrigins: string[];
}

export function createApp({
  appointmentRepository,
  systemInfo,
  allowedOrigins,
}: AppDependencies): Express {
  const app = express();

  app.disable('x-powered-by');
  app.use(cors({ origin: allowedOrigins }));
  app.use(express.json({ limit: '100kb' }));

  const systemRouter = createSystemRouter(systemInfo);
  // Kubernetes probes hit the root endpoints; /api aliases are used by the web client.
  app.use(systemRouter);
  app.use('/api', systemRouter);

  const appointmentController = createAppointmentController({
    createAppointment: new CreateAppointmentUseCase(appointmentRepository),
    listAppointments: new ListAppointmentsUseCase(appointmentRepository),
  });

  app.use('/api', createAppointmentRouter(appointmentController));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
