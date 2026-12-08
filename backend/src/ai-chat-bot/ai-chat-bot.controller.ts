import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AiChatBotService } from './ai-chat-bot.service.js';
import { CreateAiChatBotDto } from './dto/create-ai-chat-bot.dto.js';
import { UpdateAiChatBotDto } from './dto/update-ai-chat-bot.dto.js';

@Controller('ai-chat-bot')
export class AiChatBotController {
  constructor(private readonly aiChatBotService: AiChatBotService) {}

  @Post()
  async create(@Body() createAiChatBotDto: CreateAiChatBotDto) {
    return this.aiChatBotService.create(createAiChatBotDto);
  }

  @Get()
  async findAll() {
    return this.aiChatBotService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.aiChatBotService.findOne(+id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateAiChatBotDto: UpdateAiChatBotDto) {
    return this.aiChatBotService.update(+id, updateAiChatBotDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.aiChatBotService.remove(+id);
  }
}
