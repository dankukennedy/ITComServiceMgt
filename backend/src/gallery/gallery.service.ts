import { Injectable } from '@nestjs/common';
import { CreateGalleryDto } from './dto/create-gallery.dto.js';
import { UpdateGalleryDto } from './dto/update-gallery.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class GalleryService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createGalleryDto: CreateGalleryDto) {
    return 'This action adds a new gallery';
  }

  async findAll() {
    return `This action returns all gallery`;
  }

  async findOne(id: number) {
    return `This action returns a #${id} gallery`;
  }

  async update(id: number, updateGalleryDto: UpdateGalleryDto) {
    return `This action updates a #${id} gallery`;
  }

  async remove(id: number) {
    return `This action removes a #${id} gallery`;
  }
}
