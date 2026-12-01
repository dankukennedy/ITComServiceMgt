import { Module } from '@nestjs/common';
import { ExteriorGalleryService } from './exterior-gallery.service.js';
import { ExteriorGalleryController } from './exterior-gallery.controller.js';

@Module({
  controllers: [ExteriorGalleryController],
  providers: [ExteriorGalleryService],
})
export class ExteriorGalleryModule {}
