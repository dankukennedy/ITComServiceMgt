import { Test, TestingModule } from '@nestjs/testing';
import { PowerBillService } from './power-bill.service.js';

describe('PowerBillService', () => {
  let service: PowerBillService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [PowerBillService],
    }).compile();

    service = module.get<PowerBillService>(PowerBillService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
