import { ErrorInterceptor, validationExceptionFactory } from '@crm-system/shared-utils';
import { ConsoleLogger, Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { UsersModule } from './users.module';

async function bootstrap() {
  const app = await NestFactory.create(UsersModule, { logger: new ConsoleLogger({ prefix: 'Notifications' }) });
  const globalPrefix = 'api/v1';

  app.useGlobalInterceptors(new ErrorInterceptor());

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: false,
      exceptionFactory: validationExceptionFactory,
    }),
  );

  app.setGlobalPrefix(globalPrefix);
  const port = process.env.PORT || 3000;

  await app.listen(port);

  Logger.log(`🚀 Application is running on: http://localhost:${port}/${globalPrefix}`);
}

void bootstrap();
