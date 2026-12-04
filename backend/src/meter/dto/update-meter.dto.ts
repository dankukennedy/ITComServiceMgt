import { PartialType } from '@nestjs/mapped-types';
import { CreateMeterDto } from './create-meter.dto.js';

export class UpdateMeterDto extends PartialType(CreateMeterDto) {}
