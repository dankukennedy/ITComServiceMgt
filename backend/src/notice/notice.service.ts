import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateNoticeDto } from './dto/create-notice.dto.js';
import { UpdateNoticeDto } from './dto/update-notice.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Notice, Prisma } from '../../generated/prisma/index.js';

@Injectable()
export class NoticeService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createNoticeDto: CreateNoticeDto): Promise<Notice> {
    const { name } = createNoticeDto
    const nameExisted = await this.prisma.notice.findUnique({
      where:{name}
    })
    if (nameExisted) throw new ConflictException(`Notice with name exited already ${name}`)
    try {
      return await this.prisma.notice.create({
        data:createNoticeDto
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Notice with name "${name}" already exists`,);
      }
      throw new InternalServerErrorException(`Error Occurred Notice not created`)
    }
  }

  async findAll(): Promise<Notice[]> {
    return await this.prisma.notice.findMany({
      orderBy:{createdAt:'desc'}
    })
  }

  async findOne(id: string): Promise<Notice> {
    const findNotice =await this.prisma.notice.findUnique({
      where:{id}
    })
    if(!findNotice) throw new NotFoundException(`Notice not found with id: ${id}`)
    return findNotice;
  }

  async update(id: string, updateNoticeDto: UpdateNoticeDto): Promise<Notice> {
    await this.findOne(id)
    try {
      return await this.prisma.notice.update({
        where: { id },
        data: updateNoticeDto
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(`Notice with name "${updateNoticeDto.name}" already exists`,
          );
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`Notice with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to update Notice "${id}"`);
    }
  }

  async remove(id: string): Promise<Notice> {
    await this.findOne(id)
    try {
      return await this.prisma.notice.delete({
        where: { id }
      })
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Notice with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Failed to delete Notice "${id}"`);
    }
  }


}
