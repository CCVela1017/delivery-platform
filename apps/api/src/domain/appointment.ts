export interface Appointment {
  readonly id: string;
  readonly patientName: string;
  readonly medicalRecordNumber: string;
  readonly scheduledAt: string;
  readonly responsible: string;
  readonly notes: string;
  readonly createdAt: string;
}
