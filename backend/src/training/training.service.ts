import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateTrainingDto } from './dto/create-training.dto.js';
import { UpdateTrainingDto } from './dto/update-training.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Prisma, Training } from '../../generated/prisma/index.js';

@Injectable()
export class TrainingService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createTrainingDto: CreateTrainingDto) {
    const { name } = createTrainingDto
     const trainingNameExisted = await this.prisma.training.findUnique({
      where:{name}
     })
    if (trainingNameExisted) throw new ConflictException(`Training with name "${name}" already exists`,);
     try {
         return await this.prisma.training.create({
           data: createTrainingDto
         })
     } catch (error) {
       if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
         throw new ConflictException(`Training with name "${name}" already exists`,);
       }
       throw new InternalServerErrorException(`Error Occurred Training not created`)

     }
  }

  async findAll():Promise<Training[]>{
    return await this.prisma.training.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string):Promise<Training> {
    const findTraining = await this.prisma.training.findUnique({
      where: { id },
    });
    if (!findTraining)
      throw new NotFoundException(`Training with id: ${id} not found `);
    return findTraining;
  }

  async update(id: string, updateTrainingDto: UpdateTrainingDto): Promise<Training> {
    await this.findOne(id)
    try {
      return await this.prisma.training.update({
        where:{id},
        data: updateTrainingDto
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(`Training with name "${updateTrainingDto.name}" already exists`,
          );
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`Training with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to update Training "${id}"`);
    }
  }

  async remove(id: string): Promise<Training> {
    await this.findOne(id)
    try {
      return await this.prisma.training.delete({
        where:{id}
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Training with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to delete Training "${id}"`);
    }

  }


}
