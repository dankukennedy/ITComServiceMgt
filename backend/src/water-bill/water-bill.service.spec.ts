import { Test, TestingModule } from '@nestjs/testing';
import { WaterBillService } from './water-bill.service.js';

describe('WaterBillService', () => {
  let service: WaterBillService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WaterBillService],
    }).compile();

    service = module.get<WaterBillService>(WaterBillService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
