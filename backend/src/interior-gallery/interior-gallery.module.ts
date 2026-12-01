import { Module } from '@nestjs/common';
import { InteriorGalleryService } from './interior-gallery.service.js';
import { InteriorGalleryController } from './interior-gallery.controller.js';

@Module({
  controllers: [InteriorGalleryController],
  providers: [InteriorGalleryService],
})
export class InteriorGalleryModule {}
