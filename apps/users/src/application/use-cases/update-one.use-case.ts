import { UpdateOneDto } from '@application/dtos/update-one.dto';
import { UserResponseDto } from '@application/dtos/user-response.dto';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@application/ports/user.repository.port';
import { BadRequestException } from '@crm-system/shared-utils';
import { UserPersistenceMapper } from '@infrastructure/mappers/user-persistence.mapper';
import { UserResponseMapper } from '@infrastructure/mappers/user-response.mapper';

import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class UpdateOneUseCase {
  constructor(@Inject(USER_REPOSITORY_PORT) private readonly repository: UserRepositoryPort) {}

  async execute(id: string, payload: UpdateOneDto): Promise<UserResponseDto> {
    const { status } = payload;

    const user = await this.repository.getById(id);
    if (!user) {
      throw new BadRequestException('User already exists');
    }

    const model = UserPersistenceMapper.toDomain(user);
    model.updateStatus(status);

    await this.repository.updateOne(id, UserPersistenceMapper.toEntity(model));

    return UserResponseMapper.modelToDTO(model);
  }
}
