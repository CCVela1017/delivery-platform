import { z } from 'zod';

export const createAppointmentSchema = z.object({
  patientName: z
    .string()
    .trim()
    .min(2, 'Patient name must be at least 2 characters long.')
    .max(100, 'Patient name must be 100 characters or fewer.'),
  medicalRecordNumber: z
    .string()
    .trim()
    .min(1, 'Medical record number is required.')
    .max(50, 'Medical record number must be 50 characters or fewer.'),
  scheduledAt: z.iso.datetime({
    offset: true,
    error: 'Scheduled date must be a valid ISO 8601 datetime.',
  }),
  responsible: z
    .string()
    .trim()
    .min(2, 'Responsible person must be at least 2 characters long.')
    .max(100, 'Responsible person must be 100 characters or fewer.'),
  notes: z
    .string()
    .trim()
    .max(1000, 'Notes must be 1000 characters or fewer.')
    .optional()
    .default(''),
});

export type CreateAppointmentPayload = z.infer<typeof createAppointmentSchema>;
