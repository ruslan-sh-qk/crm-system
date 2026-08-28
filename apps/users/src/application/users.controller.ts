import { CreateUserDto } from '@application/dtos/create-user.dto';
import { UserResponseDto } from '@application/dtos/user-response.dto';
import { CreateUseCase } from '@application/use-cases/create.use-case';
import { GetByIdUseCase } from '@application/use-cases/get-by-id.use-case';

import { Body, Controller, Get, Param, Post } from '@nestjs/common';

@Controller()
export class UsersController {
  constructor(
    private createUserUseCase: CreateUseCase,
    private getUserByIdUseCase: GetByIdUseCase,
  ) {}

  @Post()
  async create(@Body() payload: CreateUserDto): Promise<UserResponseDto> {
    return this.createUserUseCase.execute(payload);
  }

  @Get(':id')
  async getOne(@Param('id') id: string): Promise<UserResponseDto> {
    return this.getUserByIdUseCase.execute(id);
  }
}
