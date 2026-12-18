import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, UseGuards } from '@nestjs/common';
import { MeterService } from './meter.service.js';
import { CreateMeterDto } from './dto/create-meter.dto.js';
import { UpdateMeterDto } from './dto/update-meter.dto.js';
import { Meter, Role } from '../../generated/prisma/index.js';
import { AuthGuard } from '../guard/auth.guard.js';
import { RolesGuard } from '../guard/roles.guard.js';
import { Roles } from '../decorator/roles.decorator.js';

//@UseGuards(AuthGuard, RolesGuard)
//@Roles(Role.SUPER_ADMIN)
@Controller('meter')
export class MeterController {
  constructor(private readonly meterService: MeterService) {}

  @Post()
  async create(@Body() createMeterDto: CreateMeterDto): Promise<Meter>  {
    return this.meterService.create(createMeterDto);
  }

  @Get()
  async findAll(): Promise<Meter[]>  {
    return this.meterService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Meter>  {
    return this.meterService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body(ValidationPipe) updateMeterDto: UpdateMeterDto): Promise<Meter>  {
    return this.meterService.update(id, updateMeterDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string): Promise<Meter>  {
    return this.meterService.remove(id);
  }
}
