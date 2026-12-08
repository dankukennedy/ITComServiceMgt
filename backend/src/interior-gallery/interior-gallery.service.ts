import { Injectable } from '@nestjs/common';
import { CreateInteriorGalleryDto } from './dto/create-interior-gallery.dto.js';
import { UpdateInteriorGalleryDto } from './dto/update-interior-gallery.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class InteriorGalleryService {
  constructor (private readonly prisma: PrismaService) { }

  create(createInteriorGalleryDto: CreateInteriorGalleryDto) {
    return 'This action adds a new interiorGallery';
  }

  findAll() {
    return `This action returns all interiorGallery`;
  }

  findOne(id: string) {
    return `This action returns a #${id} interiorGallery`;
  }

  update(id: string, updateInteriorGalleryDto: UpdateInteriorGalleryDto) {
    return `This action updates a #${id} interiorGallery`;
  }

  remove(id: string) {
    return `This action removes a #${id} interiorGallery`;
  }
}
