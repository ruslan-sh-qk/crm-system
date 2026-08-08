import { defineConfig } from 'drizzle-kit';
import { getRequiredEnv } from '../../libs/shared/utils'; // TODO: should be changed to general approach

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
  schema: './src/adapters/outbound/persistence/drizzle/users.schema.ts',
  out: './src/adapters/outbound/persistence/migrations',
  dbCredentials: {
    url: buildDatabaseUrl(),
  },
  migrations: {
    table: 'journal',
    schema: 'drizzle',
  },
});
