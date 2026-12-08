import { Injectable } from '@nestjs/common';
import { CreatePowerBillDto } from './dto/create-power-bill.dto.js';
import { UpdatePowerBillDto } from './dto/update-power-bill.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class PowerBillService {
  constructor (private readonly prisma: PrismaService) { }

  async  create(createPowerBillDto: CreatePowerBillDto) {
    return 'This action adds a new powerBill';
  }

  async findAll() {
    return `This action returns all powerBill`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} powerBill`;
  }

  async  update(id: string, updatePowerBillDto: UpdatePowerBillDto) {
    return `This action updates a #${id} powerBill`;
  }

  async remove(id: string) {
    return `This action removes a #${id} powerBill`;
  }
}
