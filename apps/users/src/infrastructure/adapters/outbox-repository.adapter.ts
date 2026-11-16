import { OutboxRepositoryPort } from '@application/ports/outbox.repository.port';
import { DB_CONNECTION } from '@crm-system/shared-utils';
import { TDbSchema } from '@infrastructure/db.schema';
import { outboxSchema, OutboxStatusEnum, TOutboxEntity } from '@infrastructure/outbox.schema';

import { Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';

import { NodePgDatabase } from 'drizzle-orm/node-postgres';

@Injectable()
export class OutboxRepositoryAdapter implements OutboxRepositoryPort {
  constructor(@Inject(DB_CONNECTION) private readonly db: NodePgDatabase<TDbSchema>) {}

  async getOneInPending(): Promise<TOutboxEntity | undefined> {
    return this.db.query.outbox.findFirst({
      where: eq(outboxSchema.status, OutboxStatusEnum.PENDING),
    });
  }

  async setPendingToDone(id: string): Promise<void> {
    await this.db.update(outboxSchema).set({ status: OutboxStatusEnum.DONE }).where(eq(outboxSchema.id, id));
  }
}
