import { Test, TestingModule } from '@nestjs/testing';
import { InteriorGalleryController } from './interior-gallery.controller.js';
import { InteriorGalleryService } from './interior-gallery.service.js';

describe('InteriorGalleryController', () => {
  let controller: InteriorGalleryController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [InteriorGalleryController],
      providers: [InteriorGalleryService],
    }).compile();

    controller = module.get<InteriorGalleryController>(InteriorGalleryController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
