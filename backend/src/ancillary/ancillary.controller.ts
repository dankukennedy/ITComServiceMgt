import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AncillaryService } from './ancillary.service.js';
import { CreateAncillaryDto } from './dto/create-ancillary.dto.js';
import { UpdateAncillaryDto } from './dto/update-ancillary.dto.js';

@Controller('ancillary')
export class AncillaryController {
  constructor(private readonly ancillaryService: AncillaryService) {}

  @Post()
  async create(@Body() createAncillaryDto: CreateAncillaryDto) {
    return this.ancillaryService.create(createAncillaryDto);
  }

  @Get()
  async findAll() {
    return this.ancillaryService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.ancillaryService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateAncillaryDto: UpdateAncillaryDto) {
    return this.ancillaryService.update(id, updateAncillaryDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.ancillaryService.remove(id);
  }
}
