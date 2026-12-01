import { Injectable } from '@nestjs/common';
import { CreateExteriorGalleryDto } from './dto/create-exterior-gallery.dto.js';
import { UpdateExteriorGalleryDto } from './dto/update-exterior-gallery.dto.js';

@Injectable()
export class ExteriorGalleryService {
  create(createExteriorGalleryDto: CreateExteriorGalleryDto) {
    return 'This action adds a new exteriorGallery';
  }

  findAll() {
    return `This action returns all exteriorGallery`;
  }

  findOne(id: number) {
    return `This action returns a #${id} exteriorGallery`;
  }

  update(id: number, updateExteriorGalleryDto: UpdateExteriorGalleryDto) {
    return `This action updates a #${id} exteriorGallery`;
  }

  remove(id: number) {
    return `This action removes a #${id} exteriorGallery`;
  }
}
