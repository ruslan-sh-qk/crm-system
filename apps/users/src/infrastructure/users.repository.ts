import { UserRepositoryPort } from '@application/user.repository.port';
import { DB_CONNECTION } from '@crm-system/shared-utils';
import { UserModel } from '@domain/user.model';
import { UserPersistenceMapper } from '@infrastructure/user-persistence.mapper';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { TSchema, users } from './users.schema';

@Injectable()
export class UsersRepository implements UserRepositoryPort {
  constructor(@Inject(DB_CONNECTION) private readonly db: NodePgDatabase<TSchema>) {}

  async getOne(id: string): Promise<UserModel> {
    const entityUser = await this.db.query.users.findFirst({
      where: eq(users.id, id),
    });

    if (!entityUser) {
      throw new NotFoundException(`User with id ${id} not found.`);
    }

    return UserPersistenceMapper.toDomain(entityUser);
  }

  // PG ONLY MAYBE?
  async create(user: UserModel): Promise<UserModel> {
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

    return UserPersistenceMapper.toDomain(created);
  }

  async delete(id: number) {}
}
