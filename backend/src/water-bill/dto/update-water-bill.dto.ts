import { PartialType } from '@nestjs/mapped-types';
import { CreateWaterBillDto } from './create-water-bill.dto.js';

export class UpdateWaterBillDto extends PartialType(CreateWaterBillDto) {}
