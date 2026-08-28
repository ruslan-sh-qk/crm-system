import { EventPublisherPort } from '@application/ports/event-publisher.port';
import { KAFKA_SERVICE } from '@crm-system/shared-utils';
import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

export type TUserCreatedEvent = {
  id: string;
  email: string;
  name: string;
};

@Injectable()
export class EventPublisherAdapter implements EventPublisherPort {
  constructor(@Inject(KAFKA_SERVICE) private client: ClientKafka) {}

  emitUserCreated(payload: TUserCreatedEvent): void {
    this.client.emit('user.created', payload);
  }
}
