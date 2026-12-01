import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, HttpStatus, HttpCode } from '@nestjs/common';
import { RegionService } from './region.service.js';
import { CreateRegionDto } from './dto/create-region.dto.js';
import { UpdateRegionDto } from './dto/update-region.dto.js';
import { Prisma, Region, } from '../../generated/prisma/index.js';
import { CreateManyRegionsDto } from './dto/create-many-region.dto.js';
import { UpdateManyRegionsDto } from './dto/update-many-regions.dto.js';

@Controller('region')
export class RegionController {
  constructor(private readonly regionService: RegionService) {}

  @Post()
  async create(@Body(ValidationPipe) createRegionDto: CreateRegionDto):Promise<Region> {
    return this.regionService.create(createRegionDto);
  }

  @Post('bulk')
  async createMany(@Body(ValidationPipe) createManyRegionsDto: CreateManyRegionsDto):  Promise<{ createdCount: number; skippedExisting: string[] }> {
    return this.regionService.createMany(createManyRegionsDto);
  }

  @Patch('bulk')
  updateMany(@Body() updateManyRegionsDto: UpdateManyRegionsDto){
    return this.regionService.updateMany(updateManyRegionsDto);
  }

  @Get()
  async findAll() {
    return this.regionService.findAll();
  }

  @Get(':id')
 async findOne(@Param('id') id: string):Promise<Region> {
    return this.regionService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateRegionDto: UpdateRegionDto):Promise<Region> {
    return this.regionService.update(id, updateRegionDto);
  }

  @Delete('all')
  @HttpCode(HttpStatus.OK)
  removeAll() {
    return this.regionService.removeAll();
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.regionService.remove(id);
  }


}
