import { Test, TestingModule } from '@nestjs/testing';
import { AiChatBotService } from './ai-chat-bot.service.js';

describe('AiChatBotService', () => {
  let service: AiChatBotService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AiChatBotService],
    }).compile();

    service = module.get<AiChatBotService>(AiChatBotService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
