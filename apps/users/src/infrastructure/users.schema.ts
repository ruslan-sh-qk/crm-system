import * as p from 'drizzle-orm/pg-core';

export type TUserEntity = typeof users.$inferSelect;
export type TUserSafeEntity = Omit<TUserEntity, 'password'>;
export type TNewUserEntity = typeof users.$inferInsert;
export type TSchema = { users: typeof users };

export const userStatusEnum = p.pgEnum('status', ['ACTIVE', 'INACTIVE']);

export const users = p.pgTable('users', {
  id: p.uuid('id').primaryKey().defaultRandom(),
  name: p.varchar('name').notNull(),
  email: p.varchar('email', { length: 64 }).unique().notNull(),
  confirmed: p.boolean('confirmed').notNull().default(false),
  password: p.varchar('password', { length: 25 }).notNull(),
  status: userStatusEnum('status').notNull(),
  createdAt: p.timestamp({ withTimezone: true }).notNull().defaultNow(),
});
