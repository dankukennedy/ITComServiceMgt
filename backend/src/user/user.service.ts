import {
    ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto.js';
import { UpdateUserDto } from './dto/update-user.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Users } from '../../generated/prisma/index.js';

@Injectable()
export class UserService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto):Promise<Users> {
    const { email, contact, nationalId } = createUserDto
    const emailExisted = await this.prisma.users.findFirst({
      where:{email}
    })
    if(emailExisted) throw new ConflictException(`User with email: ${email} already Existed`)
    const contactExisted = await this.prisma.users.findFirst({
      where:{contact}
    })
    if (contactExisted) throw new ConflictException(`User with contact: ${contact} already Existed`)
    const nationalIdExisted = await this.prisma.users.findFirst({
      where: { nationalId }
    })
    if (nationalIdExisted) throw new ConflictException(`User with nationalId: ${nationalId} already Existed`)
    const newUser = await this.prisma.users.create({
      data: createUserDto,
    });
    if(!newUser) throw new InternalServerErrorException(`Problem creating user`)
    return newUser
  }

  async findAll():Promise<Users[]> {
    const allUsers = await this.prisma.users.findMany();
    if(!allUsers) throw new NotFoundException(`user not found`)
    if (allUsers.length === 0) throw new NotFoundException(`No registered user not found`)
    return allUsers
  }

  async findOne(id: string): Promise<Users> {
    if (!id) throw new NotFoundException(`User not provided`);
    const findUser = await this.prisma.users.findUnique({
      where: { id },
    });
    if (!findUser) throw new NotFoundException(`User not found with ${id}`);
    return findUser;
  }

  async update(id: string, updateUserDto: UpdateUserDto): Promise<Users> {
    if (!id) throw new NotFoundException(`User not provided`);
    const findUser = await this.prisma.users.findUnique({
      where:{id}
    })
    if(!findUser) throw new NotFoundException(`User not found with id: ${id}`)
    const updateUser = await this.prisma.users.update({
      where: { id },
      data: updateUserDto,
    });
    if (!updateUser)
      throw new InternalServerErrorException(`User with  ${id} not updated`);
    return updateUser;
  }

  async remove(id: string): Promise<{message:string}> {
    if (!id) throw new NotFoundException(`User with id: ${id} not provided`);
    const user = await this.prisma.users.findUnique({ where: { id } });
    if (!user) throw new NotFoundException(`User with id: ${id} not found`);
    const deletedUser = await this.prisma.users.delete({
      where: { id },
    });
    if (!deletedUser) throw new InternalServerErrorException(`User cannot be deleted`);
    return {message:`User deleted successfully`}
  }
}
