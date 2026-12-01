import { Module } from '@nestjs/common';
import { DataService } from './data.service.js';
import { DataController } from './data.controller.js';

@Module({
  controllers: [DataController],
  providers: [DataService],
})
export class DataModule {}
