import { PartialType } from '@nestjs/mapped-types';
import { CreateDatumDto } from './create-datum.dto.js';

export class UpdateDatumDto extends PartialType(CreateDatumDto) {}
