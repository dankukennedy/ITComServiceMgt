import { Module } from '@nestjs/common';
import { CenterService } from './center.service.js';
import { CenterController } from './center.controller.js';
import { PrismaModule } from '../database/database.module.js';

@Module({
  imports: [PrismaModule],
  controllers: [CenterController],
  providers: [CenterService],
})
export class CenterModule {}
