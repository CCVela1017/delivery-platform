import type { Appointment } from '../types/appointment';
import { formatDateTime, getInitials } from '../utils/format';
import { CalendarIcon, IdCardIcon, NotesIcon, UserIcon } from './icons';

interface AppointmentCardProps {
  appointment: Appointment;
}

export function AppointmentCard({ appointment }: AppointmentCardProps) {
  const hasNotes = appointment.notes.trim().length > 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md">
      <div
        className="h-1.5 w-full bg-gradient-to-r from-slate-800 via-teal-700 to-teal-500"
        aria-hidden="true"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700 ring-1 ring-inset ring-slate-200"
            aria-hidden="true"
          >
            {getInitials(appointment.patientName)}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold text-slate-900">
              {appointment.patientName}
            </h3>
            <span className="mt-1 inline-flex max-w-full items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600 ring-1 ring-inset ring-slate-500/10">
              <IdCardIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">
                Exp. {appointment.medicalRecordNumber}
              </span>
            </span>
          </div>
        </div>

        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex items-start gap-2.5">
            <dt className="sr-only">Fecha y hora</dt>
            <CalendarIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <dd className="font-medium text-slate-800">
              {formatDateTime(appointment.scheduledAt)}
            </dd>
          </div>

          <div className="flex items-start gap-2.5">
            <dt className="sr-only">Responsable</dt>
            <UserIcon className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
            <dd className="text-slate-700">{appointment.responsible}</dd>
          </div>
        </dl>

        <div className="mt-5 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <NotesIcon className="h-3.5 w-3.5" />
            Notas adicionales
          </p>
          <p
            className={`mt-1.5 whitespace-pre-line break-words text-sm leading-relaxed ${
              hasNotes ? 'text-slate-700' : 'italic text-slate-400'
            }`}
          >
            {hasNotes ? appointment.notes : 'Sin notas adicionales.'}
          </p>
        </div>
      </div>
    </article>
  );
}
