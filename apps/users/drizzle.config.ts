import { defineConfig } from 'drizzle-kit';
import { getRequiredEnv } from '../../libs/shared/utils';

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
  schema: ['./src/infrastructure/users.schema.ts', './src/infrastructure/outbox.schema.ts'],
  out: './src/infrastructure/migrations/',
  dbCredentials: {
    url: buildDatabaseUrl(),
  },
  migrations: {
    table: 'journal',
    schema: 'drizzle',
  },
});
