import { KAFKA_SERVICE } from '@crm-system/shared-utils';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ClientsModule, Transport } from '@nestjs/microservices';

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

            return {
              transport: Transport.KAFKA,
              options: {
                client: {
                  clientId,
                  brokers,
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
