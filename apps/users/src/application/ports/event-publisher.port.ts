export type TUserCreatedEvent = {
  id: string;
  payload: unknown;
};

export abstract class EventPublisherPort {
  abstract emit(user: TUserCreatedEvent, pattern: string): void;
}

export const EVENT_BROKER_PORT = Symbol(EventPublisherPort.name);
