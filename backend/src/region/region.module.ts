import { Module } from '@nestjs/common';
import { RegionService } from './region.service.js';
import { RegionController } from './region.controller.js';
import { PrismaModule } from '../database/database.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [RegionController],
  providers: [RegionService],
})
export class RegionModule {}
