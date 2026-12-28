import { apiRequest } from './api-client';

export interface HealthResponse {
  status: string;
  service: string;
  timestamp?: string;
  uptime?: number;
}

export function fetchHealth(): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/health');
}
