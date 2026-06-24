import { defineConfig } from 'drizzle-kit';
import * as process from 'node:process';

function getRequiredEnv(key: string): string {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }

  return value;
}

function buildDatabaseUrl() {
  const host = getRequiredEnv('DB_HOST');
  const port = getRequiredEnv('DB_PORT');
  const user = getRequiredEnv('DB_USER');
  const password = getRequiredEnv('DB_PASSWORD');
  const dbName = getRequiredEnv('DB_NAME');

  return `postgresql://${user}:${password}@${host}:${port}/${dbName}`;
}

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/database/schema.ts',
  out: './src/database/migrations',
  dbCredentials: {
    url: buildDatabaseUrl(),
  },
  migrations: {
    table: 'journal',
    schema: 'drizzle',
  },
});
