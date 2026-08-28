export type TUserCreatedEvent = {
  id: string;
  email: string;
  name: string;
};

export abstract class EventPublisherPort {
  abstract emitUserCreated(user: TUserCreatedEvent): void;
}

export const EVENT_BROKER_PORT = Symbol(EventPublisherPort.name);
