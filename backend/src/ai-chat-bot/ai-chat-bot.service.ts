import { Injectable } from '@nestjs/common';
import { CreateAiChatBotDto } from './dto/create-ai-chat-bot.dto.js';
import { UpdateAiChatBotDto } from './dto/update-ai-chat-bot.dto.js';
import { PrismaService } from '../database/database.service.js';

@Injectable()
export class AiChatBotService {
  constructor (private readonly prisma: PrismaService) { }

 async create(createAiChatBotDto: CreateAiChatBotDto) {
    return 'This action adds a new aiChatBot';
  }

  async findAll() {
    return `This action returns all aiChatBot`;
  }

  async findOne(id: number) {
    return `This action returns a #${id} aiChatBot`;
  }

  async  update(id: number, updateAiChatBotDto: UpdateAiChatBotDto) {
    return `This action updates a #${id} aiChatBot`;
  }

  async remove(id: number) {
    return `This action removes a #${id} aiChatBot`;
  }
}
