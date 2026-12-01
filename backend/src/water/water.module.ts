import { Module } from '@nestjs/common';
import { WaterService } from './water.service.js';
import { WaterController } from './water.controller.js';

@Module({
  controllers: [WaterController],
  providers: [WaterService],
})
export class WaterModule {}
