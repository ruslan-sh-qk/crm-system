import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@application/user.repository.port';
import { TUserSafeEntity } from '@infrastructure/users.schema';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GetByIdUseCase {
  constructor(@Inject(USER_REPOSITORY_PORT) private readonly repository: UserRepositoryPort) {}

  async execute(id: string): Promise<TUserSafeEntity> {
    const user = await this.repository.getOne(id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }
}
