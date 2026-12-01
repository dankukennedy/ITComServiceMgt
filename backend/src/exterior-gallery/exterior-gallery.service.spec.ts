import { Test, TestingModule } from '@nestjs/testing';
import { ExteriorGalleryService } from './exterior-gallery.service.js';

describe('ExteriorGalleryService', () => {
  let service: ExteriorGalleryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ExteriorGalleryService],
    }).compile();

    service = module.get<ExteriorGalleryService>(ExteriorGalleryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
