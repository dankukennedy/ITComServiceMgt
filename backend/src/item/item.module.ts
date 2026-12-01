import { Module } from '@nestjs/common';
import { ItemService } from './item.service.js';
import { ItemController } from './item.controller.js';

@Module({
  controllers: [ItemController],
  providers: [ItemService],
})
export class ItemModule {}
