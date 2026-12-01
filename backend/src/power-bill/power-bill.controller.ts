import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PowerBillService } from './power-bill.service.js';
import { CreatePowerBillDto } from './dto/create-power-bill.dto.js';
import { UpdatePowerBillDto } from './dto/update-power-bill.dto.js';

@Controller('power-bill')
export class PowerBillController {
  constructor(private readonly powerBillService: PowerBillService) {}

  @Post()
  create(@Body() createPowerBillDto: CreatePowerBillDto) {
    return this.powerBillService.create(createPowerBillDto);
  }

  @Get()
  findAll() {
    return this.powerBillService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.powerBillService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePowerBillDto: UpdatePowerBillDto) {
    return this.powerBillService.update(+id, updatePowerBillDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.powerBillService.remove(+id);
  }
}
