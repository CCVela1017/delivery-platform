import type { Appointment, CreateAppointmentInput } from '../types/appointment';
import { apiRequest } from './api-client';

interface DataResponse<T> {
  data: T;
}

export async function fetchAppointments(): Promise<Appointment[]> {
  const response = await apiRequest<DataResponse<Appointment[]>>(
    '/appointments',
  );
  return response.data;
}

export async function createAppointment(
  input: CreateAppointmentInput,
): Promise<Appointment> {
  const response = await apiRequest<DataResponse<Appointment>>('/appointments', {
    method: 'POST',
    body: JSON.stringify(input),
  });
  return response.data;
}
