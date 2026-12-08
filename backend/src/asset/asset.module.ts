import { Module } from '@nestjs/common';
import { ItemService } from './asset.service.js';
import { ItemController } from './asset.controller.js';

@Module({
  controllers: [ItemController],
  providers: [ItemService],
})
export class ItemModule {}
