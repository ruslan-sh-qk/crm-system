import { KAFKA_SERVICE } from '@crm-system/shared-utils';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Partitioners } from 'kafkajs';

@Module({
  imports: [
    ClientsModule.registerAsync({
      clients: [
        {
          name: KAFKA_SERVICE,
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (configService: ConfigService) => {
            const clientId = configService.getOrThrow<string>('KAFKA_CLIENT_ID');
            const brokers = configService.getOrThrow<string>('KAFKA_BROKERS').split(',');
            const groupId = configService.getOrThrow<string>('KAFKA_GROUP_ID');

            return {
              transport: Transport.KAFKA,
              options: {
                client: {
                  clientId,
                  brokers,
                  retry: {
                    initialRetryTime: 300,
                    retries: 8,
                  },
                },
                consumer: {
                  groupId,
                  sessionTimeout: 10000,
                  heartbeatInterval: 3000,
                  rebalanceTimeout: 15000,
                  allowAutoTopicCreation: false,
                },
                producer: {
                  createPartitioner: Partitioners.LegacyPartitioner,
                  allowAutoTopicCreation: false,
                },
              },
            };
          },
        },
      ],
    }),
  ],
  exports: [ClientsModule],
})
export class CrmSystemKafkaModule {}
