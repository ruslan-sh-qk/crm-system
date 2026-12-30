import { BadRequestException } from '@crm-system/shared-utils';
import { UserModel, UserStatus } from '../../domain/user.model';
import { TUserEntity } from '../../infrastructure/users.schema';
import { UserRepositoryPort } from '../ports/user.repository.port';
import { CreateUseCase } from './create.use-case';

describe('CreateUseCase', () => {
  const payload = { name: 'John', email: 'john@example.com', password: 'secret' };

  let repository: jest.Mocked<UserRepositoryPort>;
  let useCase: CreateUseCase;

  beforeEach(() => {
    repository = {
      create: jest.fn(),
      updateOne: jest.fn(),
      getById: jest.fn(),
      getAll: jest.fn(),
      getByEmail: jest.fn(),
    };
    useCase = new CreateUseCase(repository);
  });

  it('creates a new inactive user and returns it without the password', async () => {
    repository.getByEmail.mockResolvedValue(undefined);
    repository.create.mockImplementation(async (user: UserModel) => user as unknown as TUserEntity);

    const result = await useCase.execute(payload);

    expect(repository.create).toHaveBeenCalledTimes(1);
    const created = repository.create.mock.calls[0][0];
    expect(created).toBeInstanceOf(UserModel);
    expect(created).toMatchObject({ ...payload, status: UserStatus.INACTIVE, confirmed: false });

    expect(result).toEqual({
      id: created.id,
      name: payload.name,
      email: payload.email,
      confirmed: false,
      status: UserStatus.INACTIVE,
    });
    expect(result).not.toHaveProperty('password');
  });

  it('throws BadRequestException when a user with this email already exists', async () => {
    repository.getByEmail.mockResolvedValue({ id: 'existing' } as TUserEntity);

    await expect(useCase.execute(payload)).rejects.toBeInstanceOf(BadRequestException);
    expect(repository.create).not.toHaveBeenCalled();
  });
});
