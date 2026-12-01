import { Test, TestingModule } from '@nestjs/testing';
import { AiChatBotController } from './ai-chat-bot.controller.js';
import { AiChatBotService } from './ai-chat-bot.service.js';

describe('AiChatBotController', () => {
  let controller: AiChatBotController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AiChatBotController],
      providers: [AiChatBotService],
    }).compile();

    controller = module.get<AiChatBotController>(AiChatBotController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
