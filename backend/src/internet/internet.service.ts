import { Injectable } from '@nestjs/common';
import { CreateInternetDto } from './dto/create-internet.dto.js';
import { UpdateInternetDto } from './dto/update-internet.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class InternetService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createInternetDto: CreateInternetDto) {
    
    return 'This action adds a new internet';
  }

  async findAll() {
    return `This action returns all internet`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} internet`;
  }

  async update(id: string, updateInternetDto: UpdateInternetDto) {
    return `This action updates a #${id} internet`;
  }

  async remove(id: string) {
    return `This action removes a #${id} internet`;
  }
}
