import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ComplainService } from './complain.service.js';
import { CreateComplainDto } from './dto/create-complain.dto.js';
import { UpdateComplainDto } from './dto/update-complain.dto.js';

@Controller('complain')
export class ComplainController {
  constructor(private readonly complainService: ComplainService) {}

  @Post()
  async create(@Body() createComplainDto: CreateComplainDto) {
    return this.complainService.create(createComplainDto);
  }

  @Get()
    async findAll() {
    return this.complainService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.complainService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateComplainDto: UpdateComplainDto) {
    return this.complainService.update(id, updateComplainDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.complainService.remove(id);
  }
}
