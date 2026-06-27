import { DB_CONNECTION } from '@crm-system/shared-utils';
import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import * as schema from '../database/schema';
import { User, users } from '../database/schema';

@Injectable()
export class UsersRepository {
  constructor(@Inject(DB_CONNECTION) private readonly db: NodePgDatabase<typeof schema>) {}

  async getOne(id: string): Promise<User | undefined> {
    return this.db.query.users.findFirst({
      where: eq(users.id, id),
    });
  }

  async create(payload: typeof schema.users.$inferInsert): Promise<void> {
    await this.db.insert(users).values(payload);
  }

  async delete(id: number) {}
}
