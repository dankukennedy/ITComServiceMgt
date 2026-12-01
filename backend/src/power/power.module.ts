import { Module } from '@nestjs/common';
import { PowerService } from './power.service.js';
import { PowerController } from './power.controller.js';

@Module({
  controllers: [PowerController],
  providers: [PowerService],
})
export class PowerModule {}
