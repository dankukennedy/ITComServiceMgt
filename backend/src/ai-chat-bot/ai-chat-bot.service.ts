import { Injectable } from '@nestjs/common';
import { CreateAiChatBotDto } from './dto/create-ai-chat-bot.dto.js';
import { UpdateAiChatBotDto } from './dto/update-ai-chat-bot.dto.js';

@Injectable()
export class AiChatBotService {
  create(createAiChatBotDto: CreateAiChatBotDto) {
    return 'This action adds a new aiChatBot';
  }

  findAll() {
    return `This action returns all aiChatBot`;
  }

  findOne(id: number) {
    return `This action returns a #${id} aiChatBot`;
  }

  update(id: number, updateAiChatBotDto: UpdateAiChatBotDto) {
    return `This action updates a #${id} aiChatBot`;
  }

  remove(id: number) {
    return `This action removes a #${id} aiChatBot`;
  }
}
