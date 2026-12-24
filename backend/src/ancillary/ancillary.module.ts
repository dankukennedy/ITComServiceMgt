import { Module } from '@nestjs/common';
import { AncillaryService } from './ancillary.service.js';
import { AncillaryController } from './ancillary.controller.js';

@Module({
  controllers: [AncillaryController],
  providers: [AncillaryService],
})
export class AncillaryModule {}
