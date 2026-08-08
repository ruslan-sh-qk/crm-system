import { CreateUserDto } from '@application/dtos/create-user.dto';
import { USER_REPOSITORY_PORT, UserRepositoryPort } from '@application/user.repository.port';
import { UserModel } from '@domain/user.model';
import { Inject, Injectable, Logger } from '@nestjs/common';

@Injectable()
export class CreateUseCase {
  private logger = new Logger(CreateUseCase.name);
  constructor(@Inject(USER_REPOSITORY_PORT) private readonly repository: UserRepositoryPort) {}

  async execute(payload: CreateUserDto): Promise<UserModel> {
    try {
      const { name, email, confirmed, status, password } = payload;
      const userModel = UserModel.create({
        name,
        email,
        confirmed,
        status,
        password,
      });

      return this.repository.create(userModel);
    } catch (e) {
      this.logger.error(e);
      throw e;
    }
  }
}
