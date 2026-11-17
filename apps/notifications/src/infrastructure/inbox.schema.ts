import * as p from 'drizzle-orm/pg-core';

export enum InboxStatusEnum {
  RECEIVED = 'RECEIVED',
  PROCESSED = 'PROCESSED',
  FAILED = 'FAILED',
}

export const inboxStatusEnum = p.pgEnum(
  'inbox_status',
  Object.values(InboxStatusEnum) as [InboxStatusEnum, ...InboxStatusEnum[]],
);

export const inboxSchema = p.pgTable('inbox', {
  eventId: p.uuid('event_id').primaryKey(),
  aggregateId: p.uuid('aggregate_id').notNull(),
  type: p.text('type').notNull(),
  payload: p.jsonb('payload').notNull(),
  status: inboxStatusEnum('status').notNull().default(InboxStatusEnum.RECEIVED),
  attempts: p.integer('attempts').notNull().default(0),
  lastError: p.text('last_error'),
  receivedAt: p.timestamp('received_at', { withTimezone: true }).notNull().defaultNow(),
  processedAt: p.timestamp('processed_at', { withTimezone: true }),
});
