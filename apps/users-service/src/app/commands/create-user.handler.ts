import { Logger } from '@nestjs/common';
import { CommandHandler, ICommandHandler } from '@nestjs/cqrs';
import { UsersRepository } from '../users.repository';
import { CreateUserCommand } from './create-user.command';

@CommandHandler(CreateUserCommand)
export class CreateUserCommandHandler implements ICommandHandler<CreateUserCommand> {
  private logger = new Logger(CreateUserCommandHandler.name);

  constructor(private repository: UsersRepository) {}

  async execute(command: CreateUserCommand): Promise<void> {
    const { name, password, email } = command;

    try {
      const newUserId = await this.repository.create({ name, password, email });
      this.logger.log(`Created user with id ${newUserId} and email: ${email}`);
    } catch (e) {
      this.logger.error(e);
    }
  }
}
