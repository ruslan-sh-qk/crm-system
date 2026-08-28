import { CreateUserDto } from '@application/dtos/create-user.dto';
import { UserResponseDto } from '@application/dtos/user-response.dto';
import { EVENT_BROKER_PORT } from '@application/ports/event-publisher.port';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@application/ports/user.repository.port';
import { UserModel } from '@domain/user.model';
import { EventPublisherAdapter } from '@infrastructure/adapters/event-publisher-adapter.service';
import { UserResponseMapper } from '@infrastructure/mappers/user-response.mapper';

import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';

@Injectable()
export class CreateUseCase {
  constructor(
    @Inject(USER_REPOSITORY_PORT) private readonly repository: UserRepositoryPort,
    @Inject(EVENT_BROKER_PORT) private kafkaService: EventPublisherAdapter,
  ) {}

  async execute(payload: CreateUserDto): Promise<UserResponseDto> {
    const { name, email, confirmed, status, password } = payload;

    const user = await this.repository.getByEmail(email);
    if (user) throw new HttpException('User already exists', HttpStatus.CONFLICT);

    const userModel = UserModel.create({
      name,
      email,
      confirmed,
      status,
      password,
    });
    const newUser = await this.repository.create(userModel);

    this.kafkaService.emitUserCreated({
      id: newUser.id,
      name,
      email,
    });

    return UserResponseMapper.toDTO(newUser);
  }
}
