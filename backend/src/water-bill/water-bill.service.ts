import { Injectable } from '@nestjs/common';
import { CreateWaterBillDto } from './dto/create-water-bill.dto.js';
import { UpdateWaterBillDto } from './dto/update-water-bill.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class WaterBillService {
  constructor (private readonly prisma: PrismaService) { }
 
  async create(createWaterBillDto: CreateWaterBillDto) {
    return 'This action adds a new waterBill';
  }

  async findAll() {
    return `This action returns all waterBill`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} waterBill`;
  }

  async update(id: string, updateWaterBillDto: UpdateWaterBillDto) {
    return `This action updates a #${id} waterBill`;
  }

  async remove(id: string) {
    return `This action removes a #${id} waterBill`;
  }
}
