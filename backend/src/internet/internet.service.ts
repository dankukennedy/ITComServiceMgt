import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateInternetDto } from './dto/create-internet.dto.js';
import { UpdateInternetDto } from './dto/update-internet.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Internet, Prisma } from '../../generated/prisma/index.js';

@Injectable()
export class InternetService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createInternetDto: CreateInternetDto):Promise<Internet> {
    const { name } = createInternetDto
    const nameExisted = await this.prisma.internet.findUnique({
      where:{name}
    })
    if (nameExisted) throw new ConflictException(`Internet with name exited already ${name}`)
    try {
      return await this.prisma.internet.create({
        data:createInternetDto
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Internet with name "${name}" already exists`,);
      }
      throw new InternalServerErrorException(`Error Occurred Internet not created`)
    }
  }

  async findAll(): Promise<Internet[]> {
    return await this.prisma.internet.findMany({
      orderBy:{createdAt:'desc'}
    });
  }


  async findOne(id: string): Promise<Internet> {
    const findInternet = await this.prisma.internet.findUnique({
      where: { id }
    });
    if (!findInternet) {
      throw new NotFoundException(`Internet with ID "${id}" not found`);
    }
    return findInternet;
  }

  async update(id: string, updateInternetDto: UpdateInternetDto): Promise<Internet> {
    await this.findOne(id);
    try {
      return await this.prisma.internet.update({
        where: { id },
        data: updateInternetDto
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(`Internet with name "${updateInternetDto.name}" already exists`);
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`Internet with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to update Internet "${id}"`);
    }
  }


  async remove(id: string): Promise<Internet> {
    await this.findOne(id);
    try {
      return await this.prisma.internet.delete({
        where: { id }
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Internet with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to delete Internet "${id}"`);
    }
  }
}

