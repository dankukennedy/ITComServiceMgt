import { Injectable } from '@nestjs/common';
import { CreateReportDto } from './dto/create-report.dto.js';
import { UpdateReportDto } from './dto/update-report.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class ReportService {
  constructor (private readonly prisma: PrismaService) { }
 
  async create(createReportDto: CreateReportDto) {
    return 'This action adds a new report';
  }

  async  findAll() {
    return `This action returns all report`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} report`;
  }

  async  update(id: string, updateReportDto: UpdateReportDto) {
    return `This action updates a #${id} report`;
  }

  async remove(id: string) {
    return `This action removes a #${id} report`;
  }
}
