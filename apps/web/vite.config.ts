import { readFileSync } from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

interface PackageMetadata {
  version?: string;
}

const packageMetadata = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
) as PackageMetadata;

const SERVICE_NAME = 'appointments-web';
const VERSION = packageMetadata.version ?? '0.0.0';

interface SystemResponse {
  statusCode: number;
  body: Record<string, unknown>;
}

function resolveSystemResponse(url: string | undefined): SystemResponse | null {
  const pathname = url?.split('?')[0];

  if (pathname === '/health') {
    return {
      statusCode: 200,
      body: {
        status: 'ok',
        service: SERVICE_NAME,
        timestamp: new Date().toISOString(),
      },
    };
  }

  if (pathname === '/version') {
    return {
      statusCode: 200,
      body: {
        service: SERVICE_NAME,
        version: VERSION,
        environment: process.env.NODE_ENV ?? 'development',
      },
    };
  }

  return null;
}

function systemEndpointsMiddleware(
  request: IncomingMessage,
  response: ServerResponse,
  next: (error?: unknown) => void,
): void {
  const systemResponse = resolveSystemResponse(request.url);

  if (!systemResponse) {
    next();
    return;
  }

  response.statusCode = systemResponse.statusCode;
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.end(JSON.stringify(systemResponse.body));
}

function systemEndpointsPlugin(): Plugin {
  return {
    name: 'system-endpoints',
    configureServer(server) {
      server.middlewares.use(systemEndpointsMiddleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(systemEndpointsMiddleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), systemEndpointsPlugin()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
  preview: {
    port: 4173,
  },
});
