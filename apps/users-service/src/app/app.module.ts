
import { CrmSystemKafkaModule } from '@crm-system/kafka';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [CrmSystemKafkaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
