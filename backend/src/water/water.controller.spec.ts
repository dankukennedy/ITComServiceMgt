import { Test, TestingModule } from '@nestjs/testing';
import { WaterController } from './water.controller.js';
import { WaterService } from './water.service.js';

describe('WaterController', () => {
  let controller: WaterController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WaterController],
      providers: [WaterService],
    }).compile();

    controller = module.get<WaterController>(WaterController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
