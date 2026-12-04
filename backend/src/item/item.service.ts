import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateItemDto } from './dto/create-item.dto.js';
import { UpdateItemDto } from './dto/update-item.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Item, Prisma } from '../../generated/prisma/index.js';

@Injectable()
export class ItemService {
  constructor(private readonly prisma:PrismaService){}

 async create(createItemDto: CreateItemDto):Promise<Item> {
   const { name, type } = createItemDto
   const findExistingItem = await this.prisma.item.findUnique({
    where:{
      name_type: { name, type }
    }
  })
   if (findExistingItem) throw new ConflictException(`Item with name "${name}" and type "${type}" already exists`)

    try {
      const newItem = await this.prisma.item.create({
        data: createItemDto,
      });
      return newItem;
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Item with name "${name}" and type "${type}" already exists`);
      }
      throw new InternalServerErrorException('Failed to create Item');
    }
  }

  async findAll(): Promise<Item[]> {
    return this.prisma.item.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string): Promise<Item> {
    const item = await this.prisma.item.findUnique({
      where: { id },
    });

    if (!item) {
      throw new NotFoundException(`Item with ID "${id}" not found`);
    }

    return item;
  }

  async update(id: string, updateItemDto: UpdateItemDto): Promise<Item> {
    await this.findOne(id); // Ensures item exists (throws 404 if not)

    try {
      return await this.prisma.item.update({
        where: { id },
        data: updateItemDto,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'An item with this name and type combination already exists',
        );
      }
      throw new InternalServerErrorException(`Failed to update Item "${id}"`);
    }
  }

  async remove(id: string): Promise<Item> {
    await this.findOne(id); // Ensures item exists (throws 404 if not)

    try {
      return await this.prisma.item.delete({
        where: { id },
      });
    } catch {
      throw new InternalServerErrorException(`Failed to delete Item "${id}"`);
    }
  }
}
