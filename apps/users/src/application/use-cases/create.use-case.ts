import { CreateDto } from '@application/dtos/create.dto';
import { UserResponseDto } from '@application/dtos/user-response.dto';
import { EVENT_BROKER_PORT } from '@application/ports/event-publisher.port';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@application/ports/user.repository.port';
import { BadRequestException } from '@crm-system/shared-utils';
import { UserModel } from '@domain/user.model';
import { EventPublisherAdapter } from '@infrastructure/adapters/event-publisher-adapter.service';
import { UserResponseMapper } from '@infrastructure/mappers/user-response.mapper';

import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class CreateUseCase {
  constructor(
    @Inject(USER_REPOSITORY_PORT) private readonly repository: UserRepositoryPort,
    @Inject(EVENT_BROKER_PORT) private kafkaService: EventPublisherAdapter,
  ) {}

  async execute(payload: CreateDto): Promise<UserResponseDto> {
    const { name, email, password } = payload;

    const user = await this.repository.getByEmail(email);
    if (user) {
      throw new BadRequestException('User already exists');
    }

    const userModel = UserModel.create({
      name,
      email,
      password,
    });
    const newUser = await this.repository.create(userModel);

    this.kafkaService.emitUserCreated({
      id: newUser.id,
      name,
      email,
    });

    return UserResponseMapper.entityToDTO(newUser);
  }
}
