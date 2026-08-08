// import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
// // import { ClientKafka } from '@nestjs/microservices';
// import Redis from 'ioredis';
// import { JobProducerService } from './job.producer.service';
//
// @Injectable()
// export class AppService implements OnModuleInit {
//   constructor(
//     // @Inject('KAFKA_SERVICE') private kafkaClient: ClientKafka,
//     @Inject('REDIS_CLIENT') private redisClient: Redis,
//     private readonly jobProducer: JobProducerService,
//   ) {}
//
//   async onModuleInit() {
//     // await this.kafkaClient.connect();
//     // await this.kafkaClient.emit('user.created', {
//     //   userId: '123',
//     //   email: 'test@gmail.com',
//     // });
//
//     await this.redisClient.set('hello', JSON.stringify({ test: 1 }));
//
//     await this.jobProducer.addNotification({ hello: 'world' });
//   }
// }
