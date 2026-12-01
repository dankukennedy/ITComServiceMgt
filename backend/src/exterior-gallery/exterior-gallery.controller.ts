import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ExteriorGalleryService } from './exterior-gallery.service.js';
import { CreateExteriorGalleryDto } from './dto/create-exterior-gallery.dto.js';
import { UpdateExteriorGalleryDto } from './dto/update-exterior-gallery.dto.js';

@Controller('exterior-gallery')
export class ExteriorGalleryController {
  constructor(private readonly exteriorGalleryService: ExteriorGalleryService) {}

  @Post()
  create(@Body() createExteriorGalleryDto: CreateExteriorGalleryDto) {
    return this.exteriorGalleryService.create(createExteriorGalleryDto);
  }

  @Get()
  findAll() {
    return this.exteriorGalleryService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.exteriorGalleryService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateExteriorGalleryDto: UpdateExteriorGalleryDto) {
    return this.exteriorGalleryService.update(+id, updateExteriorGalleryDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.exteriorGalleryService.remove(+id);
  }
}
