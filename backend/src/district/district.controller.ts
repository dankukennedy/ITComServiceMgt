import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, HttpStatus, HttpCode } from '@nestjs/common';
import { DistrictService } from './district.service.js';
import { CreateDistrictDto } from './dto/create-district.dto.js';
import { UpdateDistrictDto } from './dto/update-district.dto.js';
import { CreateManyDistrictsDto } from './dto/create-many-district.dto.js';

@Controller('district')
export class DistrictController {
  constructor(private readonly districtService: DistrictService) {}

  @Post()
  async create(@Body(ValidationPipe) createDistrictDto: CreateDistrictDto) {
    return this.districtService.create(createDistrictDto);
  }
  @Post('bulk')
  async createMany(@Body(ValidationPipe) createManyDistrictsDto: CreateManyDistrictsDto): Promise<{ createdCount: number; skippedExisting: string[] }> {
    return this.districtService.createMany(createManyDistrictsDto);
  }

  @Get()
  async findAll() {
    return this.districtService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.districtService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body(ValidationPipe) updateDistrictDto: UpdateDistrictDto) {
    return this.districtService.update(id, updateDistrictDto);
  }

  @Delete('all')
  @HttpCode(HttpStatus.OK)
  removeAll() {
    return this.districtService.removeAll();
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.districtService.remove(id);
  }
}
