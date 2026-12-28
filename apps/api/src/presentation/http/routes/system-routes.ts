import { Router } from 'express';

export interface SystemInfo {
  serviceName: string;
  version: string;
  environment: string;
}

export function createSystemRouter(info: SystemInfo): Router {
  const router = Router();

  router.get('/health', (_request, response) => {
    response.status(200).json({
      status: 'ok',
      service: info.serviceName,
      timestamp: new Date().toISOString(),
      uptime: Number(process.uptime().toFixed(2)),
    });
  });

  router.get('/version', (_request, response) => {
    response.status(200).json({
      service: info.serviceName,
      version: info.version,
      environment: info.environment,
    });
  });

  return router;
}
