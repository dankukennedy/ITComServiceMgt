import { Injectable } from '@nestjs/common';
import { CreateTrainingDto } from './dto/create-training.dto.js';
import { UpdateTrainingDto } from './dto/update-training.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class TrainingService {
  constructor (private readonly prisma: PrismaService) { }
 
  async create(createTrainingDto: CreateTrainingDto) {
    return 'This action adds a new training';
  }

  async findAll() {
    return `This action returns all training`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} training`;
  }

  async update(id: string, updateTrainingDto: UpdateTrainingDto) {
    return `This action updates a #${id} training`;
  }

  async remove(id: string) {
    return `This action removes a #${id} training`;
  }
}
