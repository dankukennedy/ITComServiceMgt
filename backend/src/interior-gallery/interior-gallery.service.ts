import { Injectable } from '@nestjs/common';
import { CreateInteriorGalleryDto } from './dto/create-interior-gallery.dto.js';
import { UpdateInteriorGalleryDto } from './dto/update-interior-gallery.dto.js';

@Injectable()
export class InteriorGalleryService {
  create(createInteriorGalleryDto: CreateInteriorGalleryDto) {
    return 'This action adds a new interiorGallery';
  }

  findAll() {
    return `This action returns all interiorGallery`;
  }

  findOne(id: number) {
    return `This action returns a #${id} interiorGallery`;
  }

  update(id: number, updateInteriorGalleryDto: UpdateInteriorGalleryDto) {
    return `This action updates a #${id} interiorGallery`;
  }

  remove(id: number) {
    return `This action removes a #${id} interiorGallery`;
  }
}
