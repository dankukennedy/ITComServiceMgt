import { Injectable } from '@nestjs/common';
import { CreateInventoryDto } from './dto/create-inventory.dto.js';
import { UpdateInventoryDto } from './dto/update-inventory.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class InventoryService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createInventoryDto: CreateInventoryDto) {
    return 'This action adds a new inventory';
  }

  async findAll() {
    return `This action returns all inventory`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} inventory`;
  }

  async update(id: string, updateInventoryDto: UpdateInventoryDto) {
    return `This action updates a #${id} inventory`;
  }

 async remove(id: string) {
    return `This action removes a #${id} inventory`;
  }
}
