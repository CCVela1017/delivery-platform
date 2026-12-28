import type { ServiceStatus } from '../hooks/useServiceHealth';
import { PlusIcon } from './icons';

interface HeaderProps {
  serviceStatus: ServiceStatus;
}

const STATUS_CONFIG: Record<
  ServiceStatus,
  { label: string; dotClassName: string; pillClassName: string }
> = {
  checking: {
    label: 'Comprobando servicio',
    dotClassName: 'bg-amber-500 animate-pulse',
    pillClassName: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  online: {
    label: 'Servicio en línea',
    dotClassName: 'bg-teal-500',
    pillClassName: 'border-teal-200 bg-teal-50 text-teal-800',
  },
  offline: {
    label: 'Servicio sin conexión',
    dotClassName: 'bg-red-500',
    pillClassName: 'border-red-200 bg-red-50 text-red-700',
  },
};

export function Header({ serviceStatus }: HeaderProps) {
  const status = STATUS_CONFIG[serviceStatus];

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-700 text-white shadow-sm"
            aria-hidden="true"
          >
            <PlusIcon className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-lg font-semibold tracking-tight text-slate-900">
              Agenda Médica
            </h1>
            <p className="hidden truncate text-xs text-slate-500 sm:block">
              Gestión de citas y expedientes
            </p>
          </div>
        </div>

        <div
          role="status"
          aria-live="polite"
          className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium ${status.pillClassName}`}
        >
          <span
            className={`h-2 w-2 rounded-full ${status.dotClassName}`}
            aria-hidden="true"
          />
          {status.label}
        </div>
      </div>
    </header>
  );
}
