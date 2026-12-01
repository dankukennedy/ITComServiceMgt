import { Module } from '@nestjs/common';
import { NoticeService } from './notice.service.js';
import { NoticeController } from './notice.controller.js';

@Module({
  controllers: [NoticeController],
  providers: [NoticeService],
})
export class NoticeModule {}
