import { UserRepositoryPort } from '@application/ports/user.repository.port';
import { DB_CONNECTION } from '@crm-system/shared-utils';
import { UserModel } from '@domain/user.model';
import { TDbSchema } from '@infrastructure/db.schema';
import { UserPersistenceMapper } from '@infrastructure/mappers/user-persistence.mapper';
import { OutboxService } from '@infrastructure/services/outbox.service';
import { TUserEntity, usersSchema, UserStatusEnum } from '@infrastructure/users.schema';

import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class UsersRepositoryAdapter implements UserRepositoryPort {
  constructor(
    @Inject(DB_CONNECTION) private readonly db: NodePgDatabase<TDbSchema>,
    private readonly outBoxService: OutboxService,
  ) {}

  async getAll(): Promise<TUserEntity[]> {
    return this.db.query.users.findMany();
  }

  async updateOne(id: string, user: TUserEntity): Promise<void> {
    await this.db
      .update(usersSchema)
      .set({ name: user.name, email: user.email, status: user.status })
      .where(eq(usersSchema.id, id));
  }

  async getById(id: string): Promise<TUserEntity | undefined> {
    return this.db.query.users.findFirst({
      where: eq(usersSchema.id, id),
    });
  }

  async create(user: UserModel): Promise<TUserEntity> {
    const toEntity = UserPersistenceMapper.toEntity(user);

    return await this.db.transaction(async (tx) => {
      const [created] = await tx.insert(usersSchema).values(toEntity).returning({
        id: usersSchema.id,
        name: usersSchema.name,
        email: usersSchema.email,
        confirmed: usersSchema.confirmed,
        status: usersSchema.status,
        password: usersSchema.password,
        createdAt: usersSchema.createdAt,
      });

      const { name, email, createdAt, status, confirmed } = created;

      await this.outBoxService.add(
        {
          payload: { name, email, createdAt, status, confirmed },
          version: 1,
          type: 'user.created',
          status: UserStatusEnum.INACTIVE,
          aggregateId: created.id,
        },
        tx,
      );

      return created;
    });
  }

  async getByEmail(email: string): Promise<TUserEntity | undefined> {
    return this.db.query.users.findFirst({
      where: eq(usersSchema.email, email),
    });
  }

  async delete(id: number) {}
}
