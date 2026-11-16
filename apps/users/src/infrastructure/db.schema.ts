import { outboxSchema } from '@infrastructure/outbox.schema';
import { ExtractTablesWithRelations } from 'drizzle-orm';
import { NodePgQueryResultHKT } from 'drizzle-orm/node-postgres';
import { PgTransaction } from 'drizzle-orm/pg-core';

import { usersSchema } from './users.schema';

export const dbSchema = {
  users: usersSchema,
  outbox: outboxSchema,
};

export type TDbSchema = typeof dbSchema;

export type TDbTransaction = PgTransaction<NodePgQueryResultHKT, TDbSchema, ExtractTablesWithRelations<TDbSchema>>;
