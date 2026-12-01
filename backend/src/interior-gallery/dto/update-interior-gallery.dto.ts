import { PartialType } from '@nestjs/mapped-types';
import { CreateInteriorGalleryDto } from './create-interior-gallery.dto.js';

export class UpdateInteriorGalleryDto extends PartialType(CreateInteriorGalleryDto) {}
