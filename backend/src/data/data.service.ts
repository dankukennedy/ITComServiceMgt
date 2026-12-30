import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateDataDto } from './dto/create-data.dto.js';
import { UpdateDataDto } from './dto/update-data.dto.js';
import { PrismaService } from '../database/database.service.js';
import { DataBundle, Prisma } from '../../generated/prisma/client.js';

@Injectable()
export class DataService {
  constructor (private readonly prisma: PrismaService) { }

  async create(userId:string, centerId:string, createDataDto: CreateDataDto):Promise<DataBundle> {
    const { internetId } = createDataDto
    const internetExisted = await this.prisma.internet.findUnique({
      where:{id:internetId}
    })
    if (!internetExisted) throw new NotFoundException(`Internet with ID "${internetId}" not found`);
    try {
      return await this.prisma.dataBundle.create({
        data:{
          ...createDataDto,
          userId,
          centerId
        }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`DataBundle with internetId "${internetId}" already exists`,);
      }
      throw new InternalServerErrorException(`Error Occurred DataBundle not created`)
    }
  }

  async findAll(): Promise<DataBundle[]> {
    return this.prisma.dataBundle.findMany({
      orderBy:{createdAt:'desc'}
    });
  }

  async findOne(id: string): Promise<DataBundle> {
    const dataBundle = await this.prisma.dataBundle.findUnique({
      where: { id }
    });
    if (!dataBundle) {
      throw new NotFoundException(`DataBundle with ID "${id}" not found`);
    }
    return dataBundle;
  }

  async  update(id: string, updateDataDto: UpdateDataDto): Promise<DataBundle> {
    await this.findOne(id);
   try {
      return await this.prisma.dataBundle.update({
        where: { id },
        data: updateDataDto
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(`DataBundle with internetId "${updateDataDto.internetId}" already exists`);
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`DataBundle with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Error occurred while updating DataBundle with ID "${id}"`);
    }
  }

  async remove(id: string) {
    await this.findOne(id);
    try {
      return await this.prisma.dataBundle.delete({
        where: { id }
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
        throw new NotFoundException(`DataBundle with ID "${id}" not found`);
      }
      throw new InternalServerErrorException(`Error occurred while deleting DataBundle with ID "${id}"`);
    }
  }

}
