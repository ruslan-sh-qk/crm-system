import { TOutboxEntity } from '@infrastructure/outbox.schema';

export abstract class OutboxRepositoryPort {
  abstract getOneInPending(): Promise<TOutboxEntity | undefined>;
}

export const OUTBOX_REPOSITORY_PORT = Symbol(OutboxRepositoryPort.name);
