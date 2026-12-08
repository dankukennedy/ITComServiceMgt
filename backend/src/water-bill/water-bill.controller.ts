import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { WaterBillService } from './water-bill.service.js';
import { CreateWaterBillDto } from './dto/create-water-bill.dto.js';
import { UpdateWaterBillDto } from './dto/update-water-bill.dto.js';

@Controller('water-bill')
export class WaterBillController {
  constructor(private readonly waterBillService: WaterBillService) {}

  @Post()
    async  create(@Body() createWaterBillDto: CreateWaterBillDto) {
    return this.waterBillService.create(createWaterBillDto);
  }

  @Get()
    async  findAll() {
    return this.waterBillService.findAll();
  }

  @Get(':id')
    async  findOne(@Param('id') id: string) {
    return this.waterBillService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateWaterBillDto: UpdateWaterBillDto) {
    return this.waterBillService.update(id, updateWaterBillDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.waterBillService.remove(id);
  }
}
