import { Module } from '@nestjs/common';
import { PowerBillService } from './power-bill.service.js';
import { PowerBillController } from './power-bill.controller.js';

@Module({
  controllers: [PowerBillController],
  providers: [PowerBillService],
})
export class PowerBillModule {}
