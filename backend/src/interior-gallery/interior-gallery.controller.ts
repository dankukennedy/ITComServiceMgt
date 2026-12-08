import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { InteriorGalleryService } from './interior-gallery.service.js';
import { CreateInteriorGalleryDto } from './dto/create-interior-gallery.dto.js';
import { UpdateInteriorGalleryDto } from './dto/update-interior-gallery.dto.js';

@Controller('interior-gallery')
export class InteriorGalleryController {
  constructor(private readonly interiorGalleryService: InteriorGalleryService) {}

  @Post()
    async  create(@Body() createInteriorGalleryDto: CreateInteriorGalleryDto) {
    return this.interiorGalleryService.create(createInteriorGalleryDto);
  }

  @Get()
  async findAll() {
    return this.interiorGalleryService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.interiorGalleryService.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateInteriorGalleryDto: UpdateInteriorGalleryDto) {
    return this.interiorGalleryService.update(id, updateInteriorGalleryDto);
  }

  @Delete(':id')
    async remove(@Param('id') id: string) {
    return this.interiorGalleryService.remove(id);
  }
}
