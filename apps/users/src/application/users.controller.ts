import { CreateDto } from '@application/dtos/create.dto';
import { UpdateOneDto } from '@application/dtos/update-one.dto';
import { UserResponseDto } from '@application/dtos/user-response.dto';
import { CreateUseCase } from '@application/use-cases/create.use-case';
import { GetAllUseCase } from '@application/use-cases/get-all.use-case';
import { GetByIdUseCase } from '@application/use-cases/get-by-id.use-case';
import { UpdateOneUseCase } from '@application/use-cases/update-one.use-case';

import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';

@Controller('users')
export class UsersController {
  constructor(
    private createUserUseCase: CreateUseCase,
    private getUserByIdUseCase: GetByIdUseCase,
    private updateOneUseCase: UpdateOneUseCase,
    private getAllUseCase: GetAllUseCase,
  ) {}

  @Post()
  async create(@Body() payload: CreateDto): Promise<UserResponseDto> {
    return this.createUserUseCase.execute(payload);
  }

  @Get(':id')
  async getOne(@Param('id') id: string): Promise<UserResponseDto> {
    return this.getUserByIdUseCase.execute(id);
  }

  @Get()
  async all(): Promise<UserResponseDto[]> {
    return this.getAllUseCase.execute();
  }

  @Put(':id')
  async updateOne(@Param('id') id: string, @Body() payload: UpdateOneDto): Promise<void> {
    await this.updateOneUseCase.execute(id, payload);
  }
}
