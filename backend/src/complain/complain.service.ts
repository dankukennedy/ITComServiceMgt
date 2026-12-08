import { Injectable } from '@nestjs/common';
import { CreateComplainDto } from './dto/create-complain.dto.js';
import { UpdateComplainDto } from './dto/update-complain.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class ComplainService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createComplainDto: CreateComplainDto) {
    return 'This action adds a new complain';
  }

  async findAll() {
    return `This action returns all complain`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} complain`;
  }

  async update(id: string, updateComplainDto: UpdateComplainDto) {
    return `This action updates a #${id} complain`;
  }

  async remove(id: string) {
    return `This action removes a #${id} complain`;
  }
}
