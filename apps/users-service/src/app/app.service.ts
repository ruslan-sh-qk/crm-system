import {
  Inject,
  Injectable,
  OnModuleInit
} from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(
    @Inject('KAFKA_SERVICE')
    private readonly kafkaClient: ClientKafka,
  ) {}

  async onModuleInit() {
    await this.kafkaClient.connect();
    await this.kafkaClient.emit(
      'user.created',
      {
        userId: '123',
        email: 'test@gmail.com',
      },
    );
  }
}
