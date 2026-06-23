import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

const JOB_QUEUE = 'JOB_QUEUE';

@Processor(JOB_QUEUE)
export class JobProcessorService extends WorkerHost {
  async process(job: Job): Promise<void> {
    // const { userId, message, channel } = job.data;
    console.log(`Data ${JSON.stringify(job.data)}`);
  }
}
