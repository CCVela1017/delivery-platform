import { useEffect, useState } from 'react';
import { fetchHealth } from '../services/system';

export type ServiceStatus = 'checking' | 'online' | 'offline';

export function useServiceHealth(pollIntervalMs = 30_000): ServiceStatus {
  const [status, setStatus] = useState<ServiceStatus>('checking');

  useEffect(() => {
    let isActive = true;

    const checkHealth = async () => {
      try {
        const health = await fetchHealth();
        if (isActive) {
          setStatus(health.status === 'ok' ? 'online' : 'offline');
        }
      } catch {
        if (isActive) {
          setStatus('offline');
        }
      }
    };

    void checkHealth();
    const intervalId = window.setInterval(() => {
      void checkHealth();
    }, pollIntervalMs);

    return () => {
      isActive = false;
      window.clearInterval(intervalId);
    };
  }, [pollIntervalMs]);

  return status;
}
