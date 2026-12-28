const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(
  /\/+$/,
  '',
);

export interface ApiErrorDetail {
  path: string;
  message: string;
}

interface ApiErrorEnvelope {
  error?: {
    code?: string;
    message?: string;
    details?: ApiErrorDetail[];
  };
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: ApiErrorDetail[];

  constructor(
    message: string,
    status: number,
    code: string,
    details?: ApiErrorDetail[],
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function apiRequest<T>(
  path: string,
  init?: RequestInit,
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: {
        Accept: 'application/json',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
        ...init?.headers,
      },
    });
  } catch {
    throw new ApiError(
      'Unable to reach the server.',
      0,
      'NETWORK_ERROR',
    );
  }

  const body: unknown = await response.json().catch(() => null);

  if (!response.ok) {
    const errorEnvelope = body as ApiErrorEnvelope | null;
    throw new ApiError(
      errorEnvelope?.error?.message ?? 'The request could not be completed.',
      response.status,
      errorEnvelope?.error?.code ?? 'REQUEST_FAILED',
      errorEnvelope?.error?.details,
    );
  }

  return body as T;
}
