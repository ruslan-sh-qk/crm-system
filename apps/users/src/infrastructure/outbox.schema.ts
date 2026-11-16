import * as p from 'drizzle-orm/pg-core';

export type TOutboxEntity = typeof outboxSchema.$inferSelect;
export type TNewOutboxEntity = typeof outboxSchema.$inferInsert;
export type TOutboxSchema = { outbox: typeof outboxSchema };

export enum OutboxStatusEnum {
  PENDING = 'PENDING',
  DONE = 'DONE',
}

export const outboxStatusEnum = p.pgEnum(
  'status',
  Object.values(OutboxStatusEnum) as [OutboxStatusEnum, ...OutboxStatusEnum[]],
);
export const outboxEventTypeEnum = p.pgEnum('event_type', ['user.created']);

export const outboxSchema = p.pgTable('outbox', {
  id: p.uuid('id').primaryKey().defaultRandom(),
  aggregateId: p.uuid('aggregate_id').notNull(),
  version: p.integer('version').notNull(),
  type: outboxEventTypeEnum('type').notNull(),
  payload: p.jsonb('payload').notNull(),
  status: outboxStatusEnum('status').notNull().default(OutboxStatusEnum.PENDING),
  createdAt: p.timestamp('created_at', { withTimezone: true }).defaultNow(),
});
