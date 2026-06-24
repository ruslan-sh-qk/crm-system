import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import Redis from 'ioredis';
import { JobProducerService } from './job.producer.service';
import * as schema from '../database/schema';
import { users } from '../database/schema';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
    @Inject('REDIS_CLIENT') private readonly redisClient: Redis,
    @Inject('DB_CONNECTION') private readonly connection: NodePgDatabase<typeof schema>,
    private readonly jobProducer: JobProducerService,
  ) {}

  async onModuleInit() {
    await this.kafkaClient.connect();
    await this.kafkaClient.emit('user.created', {
      userId: '123',
      email: 'test@gmail.com',
    });

    await this.redisClient.set('hello', JSON.stringify({ test: 1 }));

    await this.jobProducer.addNotification({ hello: 'world' });
    const test = await this.connection.select().from(users);
    console.log(`Output log for test:, ${JSON.stringify(test)}`);
  }
}
