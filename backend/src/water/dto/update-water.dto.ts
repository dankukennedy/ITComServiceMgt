import { PartialType } from '@nestjs/mapped-types';
import { CreateWaterDto } from './create-water.dto.js';

export class UpdateWaterDto extends PartialType(CreateWaterDto) {}
