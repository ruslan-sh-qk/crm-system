import { CreateUseCase } from '@application/use-cases/create.use-case';
import { GetByIdUseCase } from '@application/use-cases/get-by-id.use-case';
import { USER_REPOSITORY_PORT } from '@application/user.repository.port';
import { UsersController } from '@application/users.controller';
import { CrmSystemDatabaseModule } from '@crm-system/database';

import { UsersRepository } from '@infrastructure/users.repository';
import * as schema from '@infrastructure/users.schema';
import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

@Module({
  imports: [CrmSystemDatabaseModule.forRootAsync({ schema }), CqrsModule],
  controllers: [UsersController],
  providers: [
    CreateUseCase,
    GetByIdUseCase,
    { provide: USER_REPOSITORY_PORT, useClass: UsersRepository },
  ],
})
export class UsersModule {}
