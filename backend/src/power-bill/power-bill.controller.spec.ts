import { Test, TestingModule } from '@nestjs/testing';
import { PowerBillController } from './power-bill.controller.js';
import { PowerBillService } from './power-bill.service.js';

describe('PowerBillController', () => {
  let controller: PowerBillController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PowerBillController],
      providers: [PowerBillService],
    }).compile();

    controller = module.get<PowerBillController>(PowerBillController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
