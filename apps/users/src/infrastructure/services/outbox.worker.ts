import { EVENT_BROKER_PORT } from '@application/ports/event-publisher.port';
import { OUTBOX_REPOSITORY_PORT } from '@application/ports/outbox.repository.port';
import { JOB_QUEUE } from '@crm-system/shared-utils';
import { EventPublisherAdapter } from '@infrastructure/adapters/event-publisher-adapter.service';
import { OutboxRepositoryAdapter } from '@infrastructure/adapters/outbox-repository.adapter';
import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Inject, Logger } from '@nestjs/common';
import { Job } from 'bullmq';

@Processor(JOB_QUEUE)
export class OutBoxWorker extends WorkerHost {
  private readonly logger: Logger;

  constructor(
    @Inject(OUTBOX_REPOSITORY_PORT)
    private readonly outBoxRepositoryAdapter: OutboxRepositoryAdapter,
    @Inject(EVENT_BROKER_PORT) private eventPublisher: EventPublisherAdapter,
  ) {
    super();
    this.logger = new Logger(OutBoxWorker.name);
  }

  async process(job: Job): Promise<void> {
    switch (job.name) {
      case 'user.created':
        await this.onUserCreated(job);
        break;

      default:
        throw new Error(`Unsupported job: ${job.name}`);
    }
  }

  private async onUserCreated(job: Job): Promise<void> {
    const event = await this.outBoxRepositoryAdapter.getOneInPending();

    if (!event) {
      return;
    }

    await this.eventPublisher.emit(
      {
        eventId: event.id,
        id: event.aggregateId,
        payload: event.payload,
      },
      'user.created',
    );

    await this.outBoxRepositoryAdapter.setPendingToDone(event.id);
    this.logger.log(`Event for aggregate id: ${event.aggregateId} is sent to publisher`);
    this.logger.log(`Processing ${job.name}`);
  }
}
