import { UserResponseDto } from '@application/dtos/user-response.dto';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@application/ports/user.repository.port';
import { UserResponseMapper } from '@infrastructure/mappers/user-response.mapper';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class GetAllUseCase {
  constructor(@Inject(USER_REPOSITORY_PORT) private readonly repository: UserRepositoryPort) {}

  async execute(): Promise<UserResponseDto[]> {
    const users = await this.repository.getAll();
    return users.map((user) => UserResponseMapper.entityToDTO(user));
  }
}
