import { CrmSystemDatabaseModule } from '@crm-system/database';
import { CrmSystemKafkaModule, KafkaService } from '@crm-system/kafka';

import { Module } from '@nestjs/common';
import { NotificationsController } from './application/notifications.controller';
import { INBOX_REPOSITORY_PORT } from './application/ports/inbox.repository.port';
import { InboxRepositoryAdapter } from './infrastructure/adapters/inbox.repository.adapter';
import { dbSchema } from './infrastructure/db.schema';

@Module({
  imports: [CrmSystemKafkaModule, CrmSystemDatabaseModule.forRootAsync({ schema: dbSchema })],
  controllers: [NotificationsController],
  providers: [
    KafkaService,
    {
      provide: INBOX_REPOSITORY_PORT,
      useClass: InboxRepositoryAdapter,
    },
  ],
})
export class NotificationsModule {}
