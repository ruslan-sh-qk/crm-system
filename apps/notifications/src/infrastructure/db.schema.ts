import { ExtractTablesWithRelations } from 'drizzle-orm';
import { NodePgQueryResultHKT } from 'drizzle-orm/node-postgres';
import { PgTransaction } from 'drizzle-orm/pg-core';
import { inboxSchema } from './inbox.schema';

export const dbSchema = {
  inbox: inboxSchema,
};

export type TDbSchema = typeof dbSchema;

export type TDbTransaction = PgTransaction<NodePgQueryResultHKT, TDbSchema, ExtractTablesWithRelations<TDbSchema>>;
