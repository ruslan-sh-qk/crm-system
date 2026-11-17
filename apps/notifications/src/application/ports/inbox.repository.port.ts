export type TInboxEvent = {
  eventId: string;
  aggregateId: string;
  type: string;
  payload: unknown;
};

export abstract class InboxRepositoryPort {
  abstract saveReceived(event: TInboxEvent): Promise<boolean>;
}

export const INBOX_REPOSITORY_PORT = Symbol(InboxRepositoryPort.name);
