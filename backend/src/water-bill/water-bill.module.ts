import { Module } from '@nestjs/common';
import { WaterBillService } from './water-bill.service.js';
import { WaterBillController } from './water-bill.controller.js';

@Module({
  controllers: [WaterBillController],
  providers: [WaterBillService],
})
export class WaterBillModule {}
