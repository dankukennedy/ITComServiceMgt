import { Test, TestingModule } from '@nestjs/testing';
import { InteriorGalleryService } from './interior-gallery.service.js';

describe('InteriorGalleryService', () => {
  let service: InteriorGalleryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [InteriorGalleryService],
    }).compile();

    service = module.get<InteriorGalleryService>(InteriorGalleryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
