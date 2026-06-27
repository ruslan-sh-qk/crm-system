import { uuid } from 'drizzle-orm/pg-core';
import * as p from 'drizzle-orm/pg-core';

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export const users = p.pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: p.text(),
  email: p.varchar('email', { length: 64 }).notNull(),
  confirmed: p.boolean('confirmed').default(false),
  password: p.varchar('password', { length: 25 }).notNull(),
});
