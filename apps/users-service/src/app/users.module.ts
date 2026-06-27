import { CqrsModule } from '@nestjs/cqrs';
import { Module } from '@nestjs/common';

import { CrmSystemDatabaseModule } from '@crm-system/database';
import { CrmSystemKafkaModule } from '@crm-system/kafka';
import { CrmSystemRedisModule } from '@crm-system/redis';
import { CrmSystemQueueModule } from '@crm-system/queue';

import * as schema from '../database/schema';

import { UsersController } from './users.controller';
import { JobProcessorService } from './job-processor.service';
import { JobProducerService } from './job.producer.service';
import { UsersService } from './users.service';
import { CreateUserCommandHandler } from './commands/create-user.handler';
import { UsersRepository } from './users.repository';
import { GetUserQueryHandler } from './queries/get-user.handler';

@Module({
  imports: [
    // CrmSystemKafkaModule,
    // CrmSystemRedisModule,
    // CrmSystemQueueModule,
    CrmSystemDatabaseModule.forRootAsync({ schema }),
    CqrsModule,
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    // JobProducerService,
    // JobProcessorService,
    UsersRepository,
    CreateUserCommandHandler,
    GetUserQueryHandler,
  ],
})
export class UsersModule {}
