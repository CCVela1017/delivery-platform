export interface Appointment {
  id: string;
  patientName: string;
  medicalRecordNumber: string;
  scheduledAt: string;
  responsible: string;
  notes: string;
  createdAt: string;
}

export interface CreateAppointmentInput {
  patientName: string;
  medicalRecordNumber: string;
  scheduledAt: string;
  responsible: string;
  notes?: string;
}
