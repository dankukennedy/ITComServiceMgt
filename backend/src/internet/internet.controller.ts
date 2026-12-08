import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InternetService } from './internet.service.js';
import { CreateInternetDto } from './dto/create-internet.dto.js';
import { UpdateInternetDto } from './dto/update-internet.dto.js';

@Controller('internet')
export class InternetController {
  constructor(private readonly internetService: InternetService) {}

  @Post()
    async create(@Body() createInternetDto: CreateInternetDto) {
    return this.internetService.create(createInternetDto);
  }

  @Get()
  async findAll() {
    return this.internetService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.internetService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateInternetDto: UpdateInternetDto) {
    return this.internetService.update(id, updateInternetDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.internetService.remove(id);
  }
}
