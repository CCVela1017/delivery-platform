import { useEffect, useState, type FormEvent } from 'react';
import { ApiError } from '../services/api-client';
import type { CreateAppointmentInput } from '../types/appointment';
import {
  AlertCircleIcon,
  CalendarIcon,
  CheckCircleIcon,
  IdCardIcon,
  NotesIcon,
  PlusIcon,
  UserIcon,
} from './icons';

interface AppointmentFormProps {
  onCreate: (input: CreateAppointmentInput) => Promise<void>;
}

interface FormState {
  patientName: string;
  medicalRecordNumber: string;
  scheduledAt: string;
  responsible: string;
  notes: string;
}

type FieldErrors = Partial<Record<keyof FormState, string>>;

const EMPTY_FORM: FormState = {
  patientName: '',
  medicalRecordNumber: '',
  scheduledAt: '',
  responsible: '',
  notes: '',
};

const FIELD_ERROR_MESSAGES: Record<keyof FormState, string> = {
  patientName: 'Ingresa un nombre válido (mínimo 2 caracteres).',
  medicalRecordNumber: 'Ingresa un número de expediente válido.',
  scheduledAt: 'Selecciona una fecha y hora válidas.',
  responsible: 'Ingresa un responsable válido (mínimo 2 caracteres).',
  notes: 'Las notas deben tener 1000 caracteres o menos.',
};

const INPUT_CLASS =
  'w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 shadow-sm transition placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20';
const INPUT_ERROR_CLASS =
  'border-red-400 focus:border-red-500 focus:ring-red-500/20';
const LABEL_CLASS = 'mb-1.5 block text-sm font-medium text-slate-700';

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) {
    return null;
  }

  return (
    <p id={id} role="alert" className="mt-1.5 text-xs text-red-600">
      {message}
    </p>
  );
}

export function AppointmentForm({ onCreate }: AppointmentFormProps) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!successMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      setSuccessMessage(null);
    }, 5000);

    return () => window.clearTimeout(timeoutId);
  }, [successMessage]);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    setSubmitError(null);
    setSuccessMessage(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitError(null);
    setSuccessMessage(null);
    setFieldErrors({});

    const scheduledDate = new Date(form.scheduledAt);
    if (!form.scheduledAt || Number.isNaN(scheduledDate.getTime())) {
      setFieldErrors({ scheduledAt: FIELD_ERROR_MESSAGES.scheduledAt });
      return;
    }

    setIsSubmitting(true);

    try {
      await onCreate({
        patientName: form.patientName.trim(),
        medicalRecordNumber: form.medicalRecordNumber.trim(),
        scheduledAt: scheduledDate.toISOString(),
        responsible: form.responsible.trim(),
        notes: form.notes.trim(),
      });

      setForm(EMPTY_FORM);
      setSuccessMessage('Cita agendada correctamente.');
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === 'NETWORK_ERROR') {
          setSubmitError(
            'No se pudo conectar con el servidor. Inténtalo de nuevo.',
          );
          return;
        }

        if (error.details && error.details.length > 0) {
          const nextFieldErrors: FieldErrors = {};

          for (const detail of error.details) {
            if (detail.path in FIELD_ERROR_MESSAGES) {
              const field = detail.path as keyof FormState;
              nextFieldErrors[field] = FIELD_ERROR_MESSAGES[field];
            }
          }

          setFieldErrors(nextFieldErrors);
          setSubmitError('Revisa los campos marcados e inténtalo de nuevo.');
          return;
        }
      }

      setSubmitError(
        'No se pudo guardar la cita. Revisa los datos e inténtalo de nuevo.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      aria-labelledby="new-appointment-heading"
      className="rounded-2xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="border-b border-slate-100 px-6 py-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
            <PlusIcon className="h-4 w-4" />
          </span>
          <div>
            <h2
              id="new-appointment-heading"
              className="text-base font-semibold text-slate-900"
            >
              Nueva cita
            </h2>
            <p className="text-xs text-slate-500">
              Completa los datos para crear la tarjeta.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
        <div>
          <label htmlFor="patientName" className={LABEL_CLASS}>
            Nombre del paciente <span className="text-red-500">*</span>
          </label>
          <input
            id="patientName"
            name="patientName"
            type="text"
            required
            minLength={2}
            maxLength={100}
            autoComplete="name"
            value={form.patientName}
            onChange={(event) => updateField('patientName', event.target.value)}
            placeholder="Ej. María González"
            aria-invalid={Boolean(fieldErrors.patientName)}
            aria-describedby={
              fieldErrors.patientName ? 'patientName-error' : undefined
            }
            className={`${INPUT_CLASS} ${
              fieldErrors.patientName ? INPUT_ERROR_CLASS : ''
            }`}
          />
          <FieldError id="patientName-error" message={fieldErrors.patientName} />
        </div>

        <div>
          <label htmlFor="medicalRecordNumber" className={LABEL_CLASS}>
            Número de expediente <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <IdCardIcon className="h-4 w-4" />
            </span>
            <input
              id="medicalRecordNumber"
              name="medicalRecordNumber"
              type="text"
              required
              maxLength={50}
              value={form.medicalRecordNumber}
              onChange={(event) =>
                updateField('medicalRecordNumber', event.target.value)
              }
              placeholder="Ej. EXP-2026-001"
              aria-invalid={Boolean(fieldErrors.medicalRecordNumber)}
              aria-describedby={
                fieldErrors.medicalRecordNumber
                  ? 'medicalRecordNumber-error'
                  : undefined
              }
              className={`${INPUT_CLASS} pl-10 ${
                fieldErrors.medicalRecordNumber ? INPUT_ERROR_CLASS : ''
              }`}
            />
          </div>
          <FieldError
            id="medicalRecordNumber-error"
            message={fieldErrors.medicalRecordNumber}
          />
        </div>

        <div>
          <label htmlFor="scheduledAt" className={LABEL_CLASS}>
            Fecha y hora <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <CalendarIcon className="h-4 w-4" />
            </span>
            <input
              id="scheduledAt"
              name="scheduledAt"
              type="datetime-local"
              required
              step={60}
              value={form.scheduledAt}
              onChange={(event) =>
                updateField('scheduledAt', event.target.value)
              }
              aria-invalid={Boolean(fieldErrors.scheduledAt)}
              aria-describedby={
                fieldErrors.scheduledAt ? 'scheduledAt-error' : undefined
              }
              className={`${INPUT_CLASS} pl-10 ${
                fieldErrors.scheduledAt ? INPUT_ERROR_CLASS : ''
              }`}
            />
          </div>
          <FieldError id="scheduledAt-error" message={fieldErrors.scheduledAt} />
        </div>

        <div>
          <label htmlFor="responsible" className={LABEL_CLASS}>
            Responsable <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <UserIcon className="h-4 w-4" />
            </span>
            <input
              id="responsible"
              name="responsible"
              type="text"
              required
              minLength={2}
              maxLength={100}
              value={form.responsible}
              onChange={(event) =>
                updateField('responsible', event.target.value)
              }
              placeholder="Ej. Dra. Ana López"
              aria-invalid={Boolean(fieldErrors.responsible)}
              aria-describedby={
                fieldErrors.responsible ? 'responsible-error' : undefined
              }
              className={`${INPUT_CLASS} pl-10 ${
                fieldErrors.responsible ? INPUT_ERROR_CLASS : ''
              }`}
            />
          </div>
          <FieldError
            id="responsible-error"
            message={fieldErrors.responsible}
          />
        </div>

        <div>
          <label htmlFor="notes" className={LABEL_CLASS}>
            Notas adicionales{' '}
            <span className="font-normal text-slate-400">(opcional)</span>
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute left-0 top-3 flex items-center pl-3.5 text-slate-400">
              <NotesIcon className="h-4 w-4" />
            </span>
            <textarea
              id="notes"
              name="notes"
              rows={3}
              maxLength={1000}
              value={form.notes}
              onChange={(event) => updateField('notes', event.target.value)}
              placeholder="Indicaciones, motivo de consulta o notas relevantes…"
              aria-invalid={Boolean(fieldErrors.notes)}
              aria-describedby={fieldErrors.notes ? 'notes-error' : undefined}
              className={`${INPUT_CLASS} resize-y pl-10 ${
                fieldErrors.notes ? INPUT_ERROR_CLASS : ''
              }`}
            />
          </div>
          <FieldError id="notes-error" message={fieldErrors.notes} />
        </div>

        {submitError && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
          >
            <AlertCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{submitError}</p>
          </div>
        )}

        {successMessage && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50 px-3.5 py-3 text-sm text-teal-800"
          >
            <CheckCircleIcon className="mt-0.5 h-4 w-4 shrink-0" />
            <p>{successMessage}</p>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <span
                className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white"
                aria-hidden="true"
              />
              Guardando…
            </>
          ) : (
            <>
              <PlusIcon className="h-4 w-4" />
              Guardar cita
            </>
          )}
        </button>
      </form>
    </section>
  );
}
