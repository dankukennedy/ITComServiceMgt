import { Controller, Get, Post, Body, Patch, Param, Delete, ValidationPipe, HttpCode, HttpStatus, Logger } from '@nestjs/common';
import { CenterService } from './center.service.js';
import { CreateCenterDto } from './dto/create-center.dto.js';
import { UpdateCenterDto } from './dto/update-center.dto.js';
import { CreateManyCentersDto } from './dto/create-many-dto.js';

@Controller('center')
export class CenterController {
  constructor(private readonly centerService: CenterService) {}

  @Post()
  async create(@Body(ValidationPipe) createCenterDto: CreateCenterDto) {
    return this.centerService.create(createCenterDto);
  }

  @Post('bulk')
  async createMany(@Body(ValidationPipe) createManyCentersDto: CreateManyCentersDto) {
    return this.centerService.createMany(createManyCentersDto);
  }


  @Get()
  async findAll() {
    return this.centerService.findAll();
  }

 

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.centerService.findOne(id);
  }
  @Delete('all')
  @HttpCode(HttpStatus.OK)
  removeAll() {
    return this.centerService.removeAll();
  }
  @Patch(':id')
  async update(@Param('id') id: string, @Body(ValidationPipe) updateCenterDto: UpdateCenterDto) {
    return this.centerService.update(id, updateCenterDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.centerService.remove(id);
  }
}
