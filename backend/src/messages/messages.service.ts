import { Injectable } from '@nestjs/common';
import { CreateMessageDto } from './dto/create-message.dto.js';
import { UpdateMessageDto } from './dto/update-message.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class MessagesService {
  constructor (private readonly prisma: PrismaService) { }

  async create(createMessageDto: CreateMessageDto) {
    return 'This action adds a new message';
  }

  async findAll() {
    return `This action returns all messages`;
  }

  async findOne(id: string) {
    return `This action returns a #${id} message`;
  }

  async update(id: string, updateMessageDto: UpdateMessageDto) {
    return `This action updates a #${id} message`;
  }

  async remove(id: string) {
    return `This action removes a #${id} message`;
  }
}
