import { PartialType } from '@nestjs/mapped-types';
import { CreateExteriorGalleryDto } from './create-exterior-gallery.dto.js';

export class UpdateExteriorGalleryDto extends PartialType(CreateExteriorGalleryDto) {}
