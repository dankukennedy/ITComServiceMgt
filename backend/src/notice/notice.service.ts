import { Injectable } from '@nestjs/common';
import { CreateNoticeDto } from './dto/create-notice.dto.js';
import { UpdateNoticeDto } from './dto/update-notice.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class NoticeService {
  constructor (private readonly prisma: PrismaService) { }

  async  create(createNoticeDto: CreateNoticeDto) {
    return 'This action adds a new notice';
  }

  async findAll() {
    return `This action returns all notice`;
  }

  async findOne(id:string) {
    return `This action returns a #${id} notice`;
  }

  async update(id:string, updateNoticeDto: UpdateNoticeDto) {
    return `This action updates a #${id} notice`;
  }

  async  remove(id:string) {
    return `This action removes a #${id} notice`;
  }
}
