import { Injectable } from '@nestjs/common';
import { CommandBus, QueryBus } from '@nestjs/cqrs';

import { CreateUserCommand } from './commands/create-user.command';
import { GetUser } from './queries/get-user.query';

@Injectable()
export class UsersService {
  constructor(
    private commandBus: CommandBus,
    private queryBus: QueryBus,
  ) {}

  async create(name: string, email: string, password: string) {
    await this.commandBus.execute(new CreateUserCommand(name, email, password));
  }

  async getOne(id: string) {
    return this.queryBus.execute(new GetUser(id));
  }
}
