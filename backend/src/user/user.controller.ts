import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ValidationPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import { Request } from 'express';
import { UserService } from './user.service.js';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { Role, Users } from '../../generated/prisma/index.js';
import { ActiveUser, AuthGuard } from '../guard/auth.guard.js';
import { RolesGuard } from '../guard/roles.guard.js';
import { Roles } from '../decorator/roles.decorator.js';
import { Public } from '../decorator/public.decorator.js';

@UseGuards(AuthGuard, RolesGuard)
@Controller('user')
export class UserController {
  constructor (private readonly userService: UserService) { }

 @Public()
  @Post('signup')
  async signup(@Body(ValidationPipe) createUserDto: CreateUserDto): Promise<Users> {
    return this.userService.create(createUserDto);
  }

  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.MANAGER)
  @Post('create')
  async create(
    @Body(ValidationPipe) createUserDto: CreateUserDto,
    @Req() req: Request & { user: ActiveUser },
  ): Promise<Users> {
    return this.userService.create(createUserDto, req.user);
  }

  @Get('all')
  async findAll(@Req() req: Request & { user: ActiveUser }): Promise<Users[]> {
    return this.userService.findAll(req.user);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Req() req: Request & { user: ActiveUser },
  ): Promise<Users> {
    return this.userService.findOne(id, req.user);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateUserDto: UpdateUserDto,
    @Req() req: Request & { user: ActiveUser },
  ): Promise<Users> {
    return this.userService.update(id, updateUserDto, req.user);
  }

  @Roles(Role.SUPER_ADMIN, Role.ADMIN, Role.MANAGER)
  @Delete(':id')
  async remove(
    @Param('id') id: string,
    @Req() req: Request & { user: ActiveUser },
  ): Promise<Users> {
    return this.userService.remove(id, req.user);
  }
}