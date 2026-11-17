import { Controller, Inject, Logger } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { INBOX_REPOSITORY_PORT, InboxRepositoryPort } from './ports/inbox.repository.port';

type TUserCreatedMessage = {
  eventId: string;
  id: string;
  payload: unknown;
};

@Controller()
export class NotificationsController {
  private readonly logger = new Logger(NotificationsController.name);

  constructor(@Inject(INBOX_REPOSITORY_PORT) private readonly inboxRepository: InboxRepositoryPort) {}

  @EventPattern('user.created')
  async onUserCreated(@Payload() message: TUserCreatedMessage) {
    const { eventId, id: aggregateId, payload } = message;

    if (!eventId) {
      this.logger.warn(`EventId doesnt exist to aggregateId: ${aggregateId})`);
      return;
    }

    const isNew = await this.inboxRepository.saveReceived({
      eventId,
      aggregateId,
      type: 'user.created',
      payload,
    });

    if (!isNew) {
      this.logger.log(`Duplicated ${eventId} to skip`);
      return;
    }
  }
}
