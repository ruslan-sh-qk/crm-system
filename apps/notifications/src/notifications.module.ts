import { CrmSystemKafkaModule, KafkaService } from '@crm-system/kafka';
import { Module } from '@nestjs/common';
import { NotificationsController } from './application/notifications.controller';

@Module({
  imports: [CrmSystemKafkaModule],
  controllers: [NotificationsController],
  providers: [KafkaService],
})
export class NotificationsModule {}
