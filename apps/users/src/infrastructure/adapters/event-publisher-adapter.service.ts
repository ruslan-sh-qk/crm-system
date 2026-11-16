import { EventPublisherPort, TUserCreatedEvent } from '@application/ports/event-publisher.port';
import { KAFKA_SERVICE } from '@crm-system/shared-utils';
import { Inject, Injectable } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class EventPublisherAdapter implements EventPublisherPort {
  constructor(@Inject(KAFKA_SERVICE) private client: ClientKafka) {}

  emit(payload: TUserCreatedEvent, pattern: string): void {
    this.client.emit(pattern, payload);
  }
}
