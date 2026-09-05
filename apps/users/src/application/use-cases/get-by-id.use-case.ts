import { UserResponseDto } from '@application/dtos/user-response.dto';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@application/ports/user.repository.port';
import { UserResponseMapper } from '@infrastructure/mappers/user-response.mapper';
import { Inject, Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class GetByIdUseCase {
  constructor(@Inject(USER_REPOSITORY_PORT) private readonly repository: UserRepositoryPort) {}

  async execute(id: string): Promise<UserResponseDto> {
    const user = await this.repository.getById(id);
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return UserResponseMapper.entityToDTO(user);
  }
}
