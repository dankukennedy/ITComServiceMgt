import { ConflictException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateRoomDto } from './dto/create-room.dto.js';
import { UpdateRoomDto } from './dto/update-room.dto.js';
import { PrismaService } from '../database/database.service.js';
import { Prisma, Room } from '../../generated/prisma/index.js';

@Injectable()
export class RoomService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createRoomDto: CreateRoomDto):Promise<Room> {
    const { name } = createRoomDto
    const nameExisted = await this.prisma.room.findUnique({
      where:{name}
    })
    if (nameExisted) throw new ConflictException(`Room with name exited already ${name}`)
    try {
      return await this.prisma.room.create({
        data:createRoomDto
      })
    } catch (error) {
       if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
        throw new ConflictException(`Room with name "${name}" already exists`,);
      }
      throw new InternalServerErrorException(`Error Occurred Room not created`)
    }
  }

  async findAll(): Promise<Room[]> {
    return await this.prisma.room.findMany({
      orderBy:{createdAt:'desc'}
    });
  }

  async findOne(id: number): Promise<Room> {
    const findRoom = await this.prisma.room.findUnique({
      where: { id }
    });
    if (!findRoom) {
      throw new InternalServerErrorException(`Room with ID ${id} not found`);
    }
    return findRoom;
  }

  async update(id: number, updateRoomDto: UpdateRoomDto): Promise<Room> {
    await this.findOne(id); // Ensure the room exists before updating

    try {
      return await this.prisma.room.update({
        where: { id },
        data: updateRoomDto
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(`Room with name "${updateRoomDto.name}" already exists`);
        }
        if (error.code === 'P2025') {
          throw new NotFoundException(`Room with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Error occurred while updating room`);
    }
  }

  async remove(id: number): Promise<Room> {
    await this.findOne(id); // Ensure the room exists before removing
    try {
      return await this.prisma.room.delete({
        where: { id }
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Room with ID "${id}" not found`);
        }
      }
      throw new InternalServerErrorException(`Error occurred while removing room`);
    }
  }
}
