import { Module } from '@nestjs/common';
import { MeterService } from './meter.service.js';
import { MeterController } from './meter.controller.js';
import { PrismaModule } from '../database/database.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [MeterController],
  providers: [MeterService],
})
export class MeterModule {}
