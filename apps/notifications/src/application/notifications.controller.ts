import { Controller } from '@nestjs/common';
import { Ctx, EventPattern, KafkaContext, Payload } from '@nestjs/microservices';

@Controller()
export class NotificationsController {
  @EventPattern('user.created')
  async onUserCreated(@Payload() payload: any, @Ctx() context: KafkaContext) {
    console.log(payload);
  }
}
