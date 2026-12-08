import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExteriorGalleryService } from './exterior-gallery.service.js';
import { CreateExteriorGalleryDto } from './dto/create-exterior-gallery.dto.js';
import { UpdateExteriorGalleryDto } from './dto/update-exterior-gallery.dto.js';

@Controller('exterior-gallery')
export class ExteriorGalleryController {
  constructor(private readonly exteriorGalleryService: ExteriorGalleryService) {}

  @Post()
    async  create(@Body() createExteriorGalleryDto: CreateExteriorGalleryDto) {
    return this.exteriorGalleryService.create(createExteriorGalleryDto);
  }

  @Get()
  async findAll() {
    return this.exteriorGalleryService.findAll();
  }

  @Get(':id')
    async  findOne(@Param('id') id: string) {
    return this.exteriorGalleryService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateExteriorGalleryDto: UpdateExteriorGalleryDto) {
    return this.exteriorGalleryService.update(id, updateExteriorGalleryDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.exteriorGalleryService.remove(id);
  }
}
