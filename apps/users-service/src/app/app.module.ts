import { CrmSystemDatabaseModule } from '@crm-system/database';
import { CrmSystemKafkaModule } from '@crm-system/kafka';
import { CrmSystemRedisModule } from '@crm-system/redis';
import { CrmSystemQueueModule } from '@crm-system/queue';

import * as schema from '../database/schema';

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { JobProcessorService } from './job-processor.service';
import { JobProducerService } from './job.producer.service';

@Module({
  imports: [
    CrmSystemKafkaModule,
    CrmSystemRedisModule,
    CrmSystemQueueModule,
    CrmSystemDatabaseModule.forRootAsync({ schema }),
  ],
  controllers: [AppController],
  providers: [AppService, JobProducerService, JobProcessorService],
})
export class AppModule {}
