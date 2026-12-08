import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DataService } from './data.service.js';
import { CreateDatumDto } from './dto/create-datum.dto.js';
import { UpdateDatumDto } from './dto/update-datum.dto.js';

@Controller('data')
export class DataController {
  constructor(private readonly dataService: DataService) {}

  @Post()
  async create(@Body() createDatumDto: CreateDatumDto) {
    return this.dataService.create(createDatumDto);
  }

  @Get()
  async findAll() {
    return this.dataService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.dataService.findOne(id);
  }

  @Patch(':id')
    async update(@Param('id') id: string, @Body() updateDatumDto: UpdateDatumDto) {
    return this.dataService.update(id, updateDatumDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.dataService.remove(id);
  }
}
