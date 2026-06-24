import { JOB_QUEUE } from '@crm-system/shared-utils';
import { BullModule } from '@nestjs/bullmq';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  controllers: [],
  providers: [],
  imports: [
    BullModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        connection: {
          host: configService.getOrThrow<string>('BULL_MQ_HOST'),
          port: configService.getOrThrow<number>('BULL_MQ_PORT'),
        },
      }),
    }),
    BullModule.registerQueue({
      name: JOB_QUEUE,
    }),
  ],
  exports: [BullModule],
})
export class CrmSystemQueueModule {}
