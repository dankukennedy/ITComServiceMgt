import { ConflictException, Injectable, InternalServerErrorException } from '@nestjs/common';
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

  async findAll(): Promise<Room> {
    return `This action returns all room`;
  }

  async findOne(id: number) {
    return `This action returns a #${id} room`;
  }

  async update(id: number, updateRoomDto: UpdateRoomDto) {
    return `This action updates a #${id} room`;
  }

  async remove(id: number) {
    return `This action removes a #${id} room`;
  }
}
