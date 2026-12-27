import { PartialType } from '@nestjs/mapped-types';
import { CreateDataDto } from './create-data.dto.js';

export class UpdateDataDto extends PartialType(CreateDataDto) {}
