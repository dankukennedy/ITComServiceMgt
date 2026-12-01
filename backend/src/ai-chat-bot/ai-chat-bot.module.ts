import { Module } from '@nestjs/common';
import { AiChatBotService } from './ai-chat-bot.service.js';
import { AiChatBotController } from './ai-chat-bot.controller.js';

@Module({
  controllers: [AiChatBotController],
  providers: [AiChatBotService],
})
export class AiChatBotModule {}
