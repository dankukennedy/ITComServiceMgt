import { Injectable } from '@nestjs/common';
import { CreateWaterBillDto } from './dto/create-water-bill.dto.js';
import { UpdateWaterBillDto } from './dto/update-water-bill.dto.js';

@Injectable()
export class WaterBillService {
  create(createWaterBillDto: CreateWaterBillDto) {
    return 'This action adds a new waterBill';
  }

  findAll() {
    return `This action returns all waterBill`;
  }

  findOne(id: number) {
    return `This action returns a #${id} waterBill`;
  }

  update(id: number, updateWaterBillDto: UpdateWaterBillDto) {
    return `This action updates a #${id} waterBill`;
  }

  remove(id: number) {
    return `This action removes a #${id} waterBill`;
  }
}
