import { Injectable } from '@nestjs/common';
import { CreateDatumDto } from './dto/create-datum.dto.js';
import { UpdateDatumDto } from './dto/update-datum.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class DataService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createDatumDto: CreateDatumDto) {
    return 'This action adds a new datum';
  }

  async findAll() {
    return `This action returns all data`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} datum`;
  }

  async  update(id: string, updateDatumDto: UpdateDatumDto) {
    return `This action updates a #${id} datum`;
  }

  async remove(id: string) {
    return `This action removes a #${id} datum`;
  }
}
