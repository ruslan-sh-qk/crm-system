import { TDbTransaction } from '@infrastructure/db.schema';
import { outboxSchema, OutboxStatusEnum, TNewOutboxEntity } from '@infrastructure/outbox.schema';

import { Injectable } from '@nestjs/common';

export type TUsersEventOutBox = {
  aggregateId: string;
  type: TNewOutboxEntity['type'];
  payload: unknown;
  version: number;
  status: string;
};

@Injectable()
export class OutboxService {
  async add(event: TUsersEventOutBox, tx: TDbTransaction) {
    const { aggregateId, version, type, payload } = event;
    await tx.insert(outboxSchema).values({
      aggregateId,
      version,
      type,
      status: OutboxStatusEnum.PENDING,
      payload,
    });
  }
}
