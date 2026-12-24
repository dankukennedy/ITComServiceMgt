import { PartialType } from '@nestjs/mapped-types';
import { CreateAncillaryDto } from './create-ancillary.dto.js';

export class UpdateAncillaryDto extends PartialType(CreateAncillaryDto) {}
