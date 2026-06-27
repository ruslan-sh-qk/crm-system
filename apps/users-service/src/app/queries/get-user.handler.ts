import { QueryHandler, IQueryHandler } from '@nestjs/cqrs';
import { GetUser } from './get-user.query';
import { UsersRepository } from '../users.repository';
import { User } from '../../database/schema';
import { Logger } from '@nestjs/common';

@QueryHandler(GetUser)
export class GetUserQueryHandler implements IQueryHandler<GetUser> {
  private logger = new Logger(GetUserQueryHandler.name);

  constructor(private repository: UsersRepository) {}

  async execute(query: GetUser): Promise<User> {
    const { id } = query;
    const user = await this.repository.getOne(id);

    if (!user) {
      this.logger.warn(`User with id: ${id} is not found`);
      throw new Error(`User not found`);
    }

    return user;
  }
}
