import { AppointmentForm } from './components/AppointmentForm';
import { AppointmentList } from './components/AppointmentList';
import { Header } from './components/Header';
import { useAppointments } from './hooks/useAppointments';
import { useServiceHealth } from './hooks/useServiceHealth';

export default function App() {
  const serviceStatus = useServiceHealth();
  const { appointments, isLoading, loadError, reload, addAppointment } =
    useAppointments();

  const appointmentCountLabel = isLoading
    ? '…'
    : `${appointments.length} ${
        appointments.length === 1 ? 'cita' : 'citas'
      }`;

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Header serviceStatus={serviceStatus} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Panel de citas
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">
            Registra nuevas citas y consulta las tarjetas de tus pacientes en un
            solo lugar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5 xl:col-span-4">
            <div className="lg:sticky lg:top-24">
              <AppointmentForm
                onCreate={async (input) => {
                  await addAppointment(input);
                }}
              />
            </div>
          </div>

          <section
            className="lg:col-span-7 xl:col-span-8"
            aria-labelledby="appointments-heading"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2
                  id="appointments-heading"
                  className="text-lg font-semibold text-slate-900"
                >
                  Citas programadas
                </h2>
                <p className="text-sm text-slate-500">
                  Ordenadas cronológicamente
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
                {appointmentCountLabel}
              </span>
            </div>

            <AppointmentList
              appointments={appointments}
              isLoading={isLoading}
              errorMessage={loadError}
              onRetry={() => {
                void reload();
              }}
            />
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white/60 py-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>Agenda Médica · Tarjetas de citas y expedientes</p>
          <p>
            Los datos se almacenan en memoria hasta conectar una base de datos.
          </p>
        </div>
      </footer>
    </div>
  );
}
