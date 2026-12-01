import { ArrayMinSize, IsArray,  ValidateNested } from "class-validator";
import { CreateRegionDto } from "./create-region.dto.js";
import { Type } from "class-transformer";


export class CreateManyRegionsDto {
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => CreateRegionDto)
    regions: CreateRegionDto[];
}