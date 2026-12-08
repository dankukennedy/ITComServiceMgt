import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PowerBillService } from './power-bill.service.js';
import { CreatePowerBillDto } from './dto/create-power-bill.dto.js';
import { UpdatePowerBillDto } from './dto/update-power-bill.dto.js';

@Controller('power-bill')
export class PowerBillController {
  constructor(private readonly powerBillService: PowerBillService) {}

  @Post()
    async  create(@Body() createPowerBillDto: CreatePowerBillDto) {
    return this.powerBillService.create(createPowerBillDto);
  }

  @Get()
    async  findAll() {
    return this.powerBillService.findAll();
  }

  @Get(':id')
    async  findOne(@Param('id') id: string) {
    return this.powerBillService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updatePowerBillDto: UpdatePowerBillDto) {
    return this.powerBillService.update(id, updatePowerBillDto);
  }

  @Delete(':id')
    async  remove(@Param('id') id: string) {
    return this.powerBillService.remove(id);
  }
}
