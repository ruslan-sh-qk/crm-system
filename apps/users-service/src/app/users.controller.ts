import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller()
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post()
  async create(@Body() payload: any): Promise<void> {
    const { name, email, password } = payload;
    await this.usersService.create(name, email, password);
  }

  @Get(':id')
  async getOne(@Param('id') id: string) {
    return this.usersService.getOne(id);
  }
}
