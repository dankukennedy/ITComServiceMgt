import { Module } from '@nestjs/common';
import { InternetService } from './internet.service.js';
import { InternetController } from './internet.controller.js';

@Module({
  controllers: [InternetController],
  providers: [InternetService],
})
export class InternetModule {}
