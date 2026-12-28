import { Router } from 'express';
import type { AppointmentController } from '../controllers/appointment-controller.js';
import { validateBody } from '../middleware/validate.js';
import { createAppointmentSchema } from '../validation/appointment-schema.js';

export function createAppointmentRouter(
  controller: AppointmentController,
): Router {
  const router = Router();

  router.get('/appointments', controller.list);
  router.post(
    '/appointments',
    validateBody(createAppointmentSchema),
    controller.create,
  );

  return router;
}
