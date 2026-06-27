import { Query } from '@nestjs/cqrs';
import { User } from '../../database/schema';

export class GetUser extends Query<User> {
  constructor(public readonly id: string) {
    super();
  }
}
