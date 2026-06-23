import { InjectQueue } from '@nestjs/bullmq';
import { Injectable } from '@nestjs/common';
import { Queue } from 'bullmq';

@Injectable()
export class JobProducerService {
  constructor(@InjectQueue('JOB_QUEUE') private readonly queue: Queue<any>) {}

  async addNotification(data: any): Promise<void> {
    await this.queue.add('send-notification', data, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
    });
  }
}
