import { existsSync, readFileSync } from 'node:fs';

interface PackageMetadata {
  version?: string;
}

const envFilePath = new URL('../../../.env', import.meta.url);
if (existsSync(envFilePath)) {
  process.loadEnvFile(envFilePath);
}

function readPackageVersion(): string {
  try {
    const packageJsonUrl = new URL('../../../package.json', import.meta.url);
    const metadata = JSON.parse(
      readFileSync(packageJsonUrl, 'utf8'),
    ) as PackageMetadata;

    return metadata.version ?? '0.0.0';
  } catch {
    return '0.0.0';
  }
}

function parsePort(value: string | undefined): number {
  const port = Number(value);
  return Number.isInteger(port) && port > 0 && port <= 65_535 ? port : 3000;
}

function parseOrigins(value: string | undefined): string[] {
  const origins = (value ?? 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  return origins.length > 0 ? origins : ['http://localhost:5173'];
}

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: parsePort(process.env.PORT),
  webOrigins: parseOrigins(process.env.WEB_ORIGINS),
  serviceName: 'appointments-api',
  version: readPackageVersion(),
});
