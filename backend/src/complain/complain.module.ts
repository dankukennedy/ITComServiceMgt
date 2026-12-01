import { Module } from '@nestjs/common';
import { ComplainService } from './complain.service.js';
import { ComplainController } from './complain.controller.js';

@Module({
  controllers: [ComplainController],
  providers: [ComplainService],
})
export class ComplainModule {}
