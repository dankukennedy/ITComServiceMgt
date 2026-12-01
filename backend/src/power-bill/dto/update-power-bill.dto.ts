import { PartialType } from '@nestjs/mapped-types';
import { CreatePowerBillDto } from './create-power-bill.dto.js';

export class UpdatePowerBillDto extends PartialType(CreatePowerBillDto) {}
