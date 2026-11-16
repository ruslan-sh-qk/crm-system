import * as p from 'drizzle-orm/pg-core';

export type TUserEntity = typeof usersSchema.$inferSelect;
export type TUserSafeEntity = Omit<TUserEntity, 'password'>;
export type TNewUserEntity = typeof usersSchema.$inferInsert;
export type TSchema = { users: typeof usersSchema };

export enum UserStatusEnum {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export const userStatusEnum = p.pgEnum(
  'status',
  Object.values(UserStatusEnum) as [UserStatusEnum, ...UserStatusEnum[]],
);

export const usersSchema = p.pgTable('users', {
  id: p.uuid('id').primaryKey().defaultRandom(),
  name: p.varchar('name').notNull(),
  email: p.varchar('email', { length: 64 }).unique().notNull(),
  confirmed: p.boolean('confirmed').notNull().default(false),
  password: p.varchar('password', { length: 25 }).notNull(),
  status: userStatusEnum('status').notNull().default(UserStatusEnum.INACTIVE),
  createdAt: p.timestamp({ withTimezone: true }).notNull().defaultNow(),
});
