import { env } from './infrastructure/config/env.js';
import { InMemoryAppointmentRepository } from './infrastructure/repositories/in-memory-appointment-repository.js';
import { createApp } from './presentation/http/app.js';

const appointmentRepository = new InMemoryAppointmentRepository();

const app = createApp({
  appointmentRepository,
  allowedOrigins: env.webOrigins,
  systemInfo: {
    serviceName: env.serviceName,
    version: env.version,
    environment: env.nodeEnv,
  },
});

const server = app.listen(env.port, () => {
  console.log(
    `[${env.serviceName}] listening on http://localhost:${env.port} (${env.nodeEnv})`,
  );
});

function shutdown(signal: NodeJS.Signals): void {
  console.log(`[${env.serviceName}] received ${signal}, shutting down...`);

  server.close((error) => {
    if (error) {
      console.error(`[${env.serviceName}] error while closing server:`, error);
      process.exitCode = 1;
    }
    process.exit();
  });
}

process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
