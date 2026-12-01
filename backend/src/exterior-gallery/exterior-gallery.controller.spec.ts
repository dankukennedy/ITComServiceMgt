import { Test, TestingModule } from '@nestjs/testing';
import { ExteriorGalleryController } from './exterior-gallery.controller.js';
import { ExteriorGalleryService } from './exterior-gallery.service.js';

describe('ExteriorGalleryController', () => {
  let controller: ExteriorGalleryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ExteriorGalleryController],
      providers: [ExteriorGalleryService],
    }).compile();

    controller = module.get<ExteriorGalleryController>(ExteriorGalleryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
