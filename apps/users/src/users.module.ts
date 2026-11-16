import { EVENT_BROKER_PORT } from '@application/ports/event-publisher.port';
import { OUTBOX_REPOSITORY_PORT } from '@application/ports/outbox.repository.port';
import { USER_REPOSITORY_PORT } from '@application/ports/user.repository.port';
import { CreateUseCase } from '@application/use-cases/create.use-case';
import { GetAllUseCase } from '@application/use-cases/get-all.use-case';
import { GetByIdUseCase } from '@application/use-cases/get-by-id.use-case';

import { UpdateOneUseCase } from '@application/use-cases/update-one.use-case';
import { UsersController } from '@application/users.controller';
import { CrmSystemDatabaseModule } from '@crm-system/database';
import { CrmSystemKafkaModule, KafkaService } from '@crm-system/kafka';
import { CrmSystemQueueModule } from '@crm-system/queue';
import { EventPublisherAdapter } from '@infrastructure/adapters/event-publisher-adapter.service';
import { OutboxRepositoryAdapter } from '@infrastructure/adapters/outbox-repository.adapter';

import { UsersRepositoryAdapter } from '@infrastructure/adapters/users-repository.adapter';

import { dbSchema } from '@infrastructure/db.schema';
import { OutboxService } from '@infrastructure/services/outbox.service';
import { OutBoxWorker } from '@infrastructure/services/outbox.worker';
import { QueueScheduler } from '@infrastructure/services/queue.scheduler';
import { Module } from '@nestjs/common';

@Module({
  imports: [CrmSystemDatabaseModule.forRootAsync({ schema: dbSchema }), CrmSystemKafkaModule, CrmSystemQueueModule],
  controllers: [UsersController],
  providers: [
    CreateUseCase,
    GetByIdUseCase,
    UpdateOneUseCase,
    GetAllUseCase,
    KafkaService,
    OutboxService,
    OutBoxWorker,
    QueueScheduler,
    { provide: EVENT_BROKER_PORT, useClass: EventPublisherAdapter },
    { provide: USER_REPOSITORY_PORT, useClass: UsersRepositoryAdapter },
    { provide: OUTBOX_REPOSITORY_PORT, useClass: OutboxRepositoryAdapter },
  ],
})
export class UsersModule {}
