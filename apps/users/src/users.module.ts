import { EVENT_BROKER_PORT } from '@application/ports/event-publisher.port';
import { USER_REPOSITORY_PORT } from '@application/ports/user.repository.port';
import { CreateUseCase } from '@application/use-cases/create.use-case';
import { GetByIdUseCase } from '@application/use-cases/get-by-id.use-case';

import { UsersController } from '@application/users.controller';
import { CrmSystemDatabaseModule } from '@crm-system/database';
import { CrmSystemKafkaModule } from '@crm-system/kafka';
import { EventPublisherAdapter } from '@infrastructure/adapters/event-publisher-adapter.service';
import { UsersRepositoryAdapter } from '@infrastructure/adapters/users-repository.adapter';

import { KafkaService } from '@infrastructure/service/kafka.service';

import * as schema from '@infrastructure/users.schema';
import { Module } from '@nestjs/common';

@Module({
  imports: [CrmSystemDatabaseModule.forRootAsync({ schema }), CrmSystemKafkaModule],
  controllers: [UsersController],
  providers: [
    CreateUseCase,
    GetByIdUseCase,
    KafkaService,
    { provide: EVENT_BROKER_PORT, useClass: EventPublisherAdapter },
    { provide: USER_REPOSITORY_PORT, useClass: UsersRepositoryAdapter },
  ],
})
export class UsersModule {}
