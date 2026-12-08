import { Injectable } from '@nestjs/common';
import { CreateExteriorGalleryDto } from './dto/create-exterior-gallery.dto.js';
import { UpdateExteriorGalleryDto } from './dto/update-exterior-gallery.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class ExteriorGalleryService {
  constructor (private readonly prisma: PrismaService) { }

  create(createExteriorGalleryDto: CreateExteriorGalleryDto) {
    return 'This action adds a new exteriorGallery';
  }

  findAll() {
    return `This action returns all exteriorGallery`;
  }

  findOne(id: string) {
    return `This action returns a #${id} exteriorGallery`;
  }

  update(id: string, updateExteriorGalleryDto: UpdateExteriorGalleryDto) {
    return `This action updates a #${id} exteriorGallery`;
  }

  remove(id: string) {
    return `This action removes a #${id} exteriorGallery`;
  }
}
