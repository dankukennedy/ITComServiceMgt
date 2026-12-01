import { ArrayMinSize, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { UpdateRegionItemDto } from './update-region-item.dto.js';

export class UpdateManyRegionsDto {
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => UpdateRegionItemDto)
    regions: UpdateRegionItemDto[];
}