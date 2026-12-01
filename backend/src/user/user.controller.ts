import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { Users } from '../../generated/prisma/index.js';

@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
  ) {}

  @Post('signup')
  async create(@Body(ValidationPipe) createUserDto: CreateUserDto):Promise<Users> {
    return this.userService.create(createUserDto);
  }

  @Get('all')
  async findAll():Promise<Users[]> {
    return this.userService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string):Promise<Users> {
    return this.userService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body(ValidationPipe) updateUserDto: UpdateUserDto):Promise<Users> {
    return this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string):Promise<{message:string}> {
    return this.userService.remove(id);
  }
}
