import { PartialType } from '@nestjs/mapped-types';
import { CreateAiChatBotDto } from './create-ai-chat-bot.dto.js';

export class UpdateAiChatBotDto extends PartialType(CreateAiChatBotDto) {}
