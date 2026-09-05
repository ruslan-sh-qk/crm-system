import { UserRepositoryPort } from '@application/ports/user.repository.port';
import { DB_CONNECTION } from '@crm-system/shared-utils';
import { UserModel } from '@domain/user.model';
import { UserPersistenceMapper } from '@infrastructure/mappers/user-persistence.mapper';
import { TSchema, TUserEntity, users } from '@infrastructure/users.schema';

import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class UsersRepositoryAdapter implements UserRepositoryPort {
  constructor(@Inject(DB_CONNECTION) private readonly db: NodePgDatabase<TSchema>) {}

  async getAll(): Promise<TUserEntity[]> {
    return this.db.query.users.findMany();
  }

  async updateOne(id: string, user: TUserEntity): Promise<void> {
    await this.db
      .update(users)
      .set({ name: user.name, email: user.email, status: user.status })
      .where(eq(users.id, id));
  }

  async getById(id: string): Promise<TUserEntity | undefined> {
    return this.db.query.users.findFirst({
      where: eq(users.id, id),
    });
  }

  async create(user: UserModel): Promise<TUserEntity> {
    const toEntity = UserPersistenceMapper.toEntity(user);

    const [created] = await this.db.insert(users).values(toEntity).returning({
      id: users.id,
      name: users.name,
      email: users.email,
      confirmed: users.confirmed,
      status: users.status,
      password: users.password,
      createdAt: users.createdAt,
    });

    return created;
  }

  async getByEmail(email: string): Promise<TUserEntity | undefined> {
    return this.db.query.users.findFirst({
      where: eq(users.email, email),
    });
  }

  async delete(id: number) {}
}
