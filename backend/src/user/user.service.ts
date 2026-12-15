import {
    BadRequestException,
    ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Prisma, Users } from '../../generated/prisma/index.js';
import { PasswordService } from '../password/password.service.js';

@Injectable()
export class UserService {
  constructor(
    private readonly passwordService: PasswordService,
    private readonly prisma: PrismaService
  ) {}

  async create(createUserDto: CreateUserDto): Promise<Users> {
    const { email, contact, nationalId, password } = createUserDto;

    const emailExisted = await this.prisma.users.findFirst({
      where: { email },
    });
    if (emailExisted) {
      throw new ConflictException(`User with email "${email}" already exists`);
    }

    if (contact) {
      const contactExisted = await this.prisma.users.findFirst({
        where: { contact },
      });
      if (contactExisted) {
        throw new ConflictException(`User with contact "${contact}" already exists`);
      }
    }

    if (nationalId) {
      const nationalIdExisted = await this.prisma.users.findFirst({
        where: { nationalId },
      });
      if (nationalIdExisted) {
        throw new ConflictException(
          `User with nationalId "${nationalId}" already exists`,
        );
      }
    }

    const hashedPassword = await this.passwordService.hashPassword(password);

    try {
      return await this.prisma.users.create({
        data: {
          ...createUserDto,
          password: hashedPassword,
        },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException('User with unique field already exists');
        }
        if (error.code === 'P2003') {
          throw new BadRequestException('Invalid centerId reference');
        }
      }
      throw new InternalServerErrorException('Problem creating user');
    }
  }

  async findAll(): Promise<Users[]> {
    return this.prisma.users.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<Users> {
    const findUser = await this.prisma.users.findUnique({
      where: { id },
    });

    if (!findUser) {
      throw new NotFoundException(`User not found with ID "${id}"`);
    }

    return findUser;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<Users> {
    await this.findOne(id);

    const dataToUpdate: Prisma.UsersUpdateInput = {
      ...updateUserDto,
    };

    if (updateUserDto.password) {
      dataToUpdate.password = await this.passwordService.hashPassword(updateUserDto.password);
    }

    try {
      return await this.prisma.users.update({
        where: { id },
        data: dataToUpdate,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          const target = Array.isArray(error.meta?.target)
            ? error.meta.target.join(', ')
            : 'unique field';
          throw new ConflictException(`User with that ${target} already exists`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException('Invalid centerId reference');
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`User not found with ID "${id}"`);
        }
      }

      throw new InternalServerErrorException(`User with ID "${id}" not updated`);
    }
  }

  async remove(id: string): Promise<Users> {
    await this.findOne(id);

    try {
      return await this.prisma.users.delete({
        where: { id },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`User not found with ID "${id}"`);
      }
      throw new InternalServerErrorException('User cannot be deleted');
    }
  }
}
