import { Test, TestingModule } from '@nestjs/testing';
import { WaterBillController } from './water-bill.controller.js';
import { WaterBillService } from './water-bill.service.js';

describe('WaterBillController', () => {
  let controller: WaterBillController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WaterBillController],
      providers: [WaterBillService],
    }).compile();

    controller = module.get<WaterBillController>(WaterBillController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
