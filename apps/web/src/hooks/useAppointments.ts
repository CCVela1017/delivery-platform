import { useCallback, useEffect, useState } from 'react';
import { createAppointment, fetchAppointments } from '../services/appointments';
import type { Appointment, CreateAppointmentInput } from '../types/appointment';

function sortByScheduledAt(appointments: Appointment[]): Appointment[] {
  return [...appointments].sort(
    (first, second) => Date.parse(first.scheduledAt) - Date.parse(second.scheduledAt),
  );
}

export function useAppointments() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const loadAppointments = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);

    try {
      const data = await fetchAppointments();
      setAppointments(sortByScheduledAt(data));
    } catch {
      setLoadError(
        'No se pudieron cargar las citas. Verifica la conexión con el servidor.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAppointments();
  }, [loadAppointments]);

  const addAppointment = useCallback(async (input: CreateAppointmentInput) => {
    const created = await createAppointment(input);
    setAppointments((current) => sortByScheduledAt([...current, created]));
    return created;
  }, []);

  return {
    appointments,
    isLoading,
    loadError,
    reload: loadAppointments,
    addAppointment,
  };
}
