import { Injectable } from '@nestjs/common';
import { CreateAttendanceDto } from './dto/create-attendance.dto.js';
import { UpdateAttendanceDto } from './dto/update-attendance.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class AttendanceService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createAttendanceDto: CreateAttendanceDto) {
    return 'This action adds a new attendance';
  }

  async findAll() {
    return `This action returns all attendance`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} attendance`;
  }

  async update(id: string, updateAttendanceDto: UpdateAttendanceDto) {
    return `This action updates a #${id} attendance`;
  }

  async remove(id: string) {
    return `This action removes a #${id} attendance`;
  }
}
