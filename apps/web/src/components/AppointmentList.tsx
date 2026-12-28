import type { Appointment } from '../types/appointment';
import { AppointmentCard } from './AppointmentCard';
import { AlertCircleIcon, CalendarIcon, RefreshIcon } from './icons';

interface AppointmentListProps {
  appointments: Appointment[];
  isLoading: boolean;
  errorMessage: string | null;
  onRetry: () => void;
}

function LoadingSkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
      aria-busy="true"
      aria-label="Cargando citas"
    >
      {[0, 1].map((item) => (
        <div
          key={item}
          className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
        >
          <div className="flex items-center gap-3">
            <div className="h-11 w-11 rounded-full bg-slate-200" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-2/3 rounded bg-slate-200" />
              <div className="h-3 w-1/3 rounded bg-slate-100" />
            </div>
          </div>
          <div className="mt-6 space-y-3">
            <div className="h-3 w-1/2 rounded bg-slate-200" />
            <div className="h-3 w-2/5 rounded bg-slate-100" />
          </div>
          <div className="mt-6 h-16 rounded-xl bg-slate-100" />
        </div>
      ))}
    </div>
  );
}

export function AppointmentList({
  appointments,
  isLoading,
  errorMessage,
  onRetry,
}: AppointmentListProps) {
  if (isLoading) {
    return <LoadingSkeleton />;
  }

  if (errorMessage) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center rounded-2xl border border-red-200 bg-white px-6 py-10 text-center shadow-sm"
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-600">
          <AlertCircleIcon className="h-5 w-5" />
        </span>
        <p className="mt-4 text-sm font-medium text-slate-900">
          No se pudieron cargar las citas
        </p>
        <p className="mt-1 max-w-sm text-sm text-slate-500">{errorMessage}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-5 inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
        >
          <RefreshIcon className="h-4 w-4" />
          Reintentar
        </button>
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-slate-500">
          <CalendarIcon className="h-5 w-5" />
        </span>
        <p className="mt-4 text-sm font-semibold text-slate-900">
          No hay citas registradas
        </p>
        <p className="mt-1 max-w-xs text-sm text-slate-500">
          Crea la primera cita con el formulario para ver su tarjeta aquí.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {appointments.map((appointment) => (
        <AppointmentCard key={appointment.id} appointment={appointment} />
      ))}
    </div>
  );
}
