import { Injectable } from '@nestjs/common';
import { CreatePowerBillDto } from './dto/create-power-bill.dto.js';
import { UpdatePowerBillDto } from './dto/update-power-bill.dto.js';

@Injectable()
export class PowerBillService {
  create(createPowerBillDto: CreatePowerBillDto) {
    return 'This action adds a new powerBill';
  }

  findAll() {
    return `This action returns all powerBill`;
  }

  findOne(id: number) {
    return `This action returns a #${id} powerBill`;
  }

  update(id: number, updatePowerBillDto: UpdatePowerBillDto) {
    return `This action updates a #${id} powerBill`;
  }

  remove(id: number) {
    return `This action removes a #${id} powerBill`;
  }
}
