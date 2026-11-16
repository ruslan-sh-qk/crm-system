import { JOB_QUEUE } from '@crm-system/shared-utils';
import { InjectQueue } from '@nestjs/bullmq';
import { Injectable, OnModuleInit } from '@nestjs/common';
import { Queue } from 'bullmq';

@Injectable()
export class QueueScheduler implements OnModuleInit {
  constructor(@InjectQueue(JOB_QUEUE) private queue: Queue) {}

  async onModuleInit() {
    await this.queue.upsertJobScheduler(
      'user-scheduler',
      {
        every: 10000,
      },
      {
        name: 'user.created',
        opts: {
          removeOnComplete: true,
        },
      },
    );
  }
}
