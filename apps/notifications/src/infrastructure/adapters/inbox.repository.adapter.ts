import { DB_CONNECTION } from '@crm-system/shared-utils';

import { Inject, Injectable } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { InboxRepositoryPort, TInboxEvent } from '../../application/ports/inbox.repository.port';
import { TDbSchema } from '../db.schema';
import { inboxSchema, InboxStatusEnum } from '../inbox.schema';

@Injectable()
export class InboxRepositoryAdapter implements InboxRepositoryPort {
  constructor(@Inject(DB_CONNECTION) private readonly db: NodePgDatabase<TDbSchema>) {}

  async saveReceived(event: TInboxEvent): Promise<boolean> {
    const inserted = await this.db
      .insert(inboxSchema)
      .values({
        eventId: event.eventId,
        aggregateId: event.aggregateId,
        type: event.type,
        payload: event.payload,
        status: InboxStatusEnum.RECEIVED,
      })
      .onConflictDoNothing({ target: inboxSchema.eventId })
      .returning({ eventId: inboxSchema.eventId });

    return inserted.length > 0;
  }
}
