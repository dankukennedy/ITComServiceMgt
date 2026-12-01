import { Module } from '@nestjs/common';
import { DistrictService } from './district.service.js';
import { DistrictController } from './district.controller.js';
import { PrismaModule } from '../database/database.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [DistrictController],
  providers: [DistrictService],
})
export class DistrictModule {}
