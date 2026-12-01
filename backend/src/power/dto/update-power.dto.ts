import { PartialType } from '@nestjs/mapped-types';
import { CreatePowerDto } from './create-power.dto.js';

export class UpdatePowerDto extends PartialType(CreatePowerDto) {}
