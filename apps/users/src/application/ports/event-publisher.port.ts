export type TUserCreatedEvent = {
  eventId: string;
  id: string;
  payload: unknown;
};

export abstract class EventPublisherPort {
  abstract emit(user: TUserCreatedEvent, pattern: string): Promise<void>;
}

export const EVENT_BROKER_PORT = Symbol(EventPublisherPort.name);
