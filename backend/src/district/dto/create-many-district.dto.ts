import { ArrayMinSize, IsArray, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { CreateDistrictDto } from "./create-district.dto.js";


export class CreateManyDistrictsDto {
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => CreateDistrictDto)
    districts: CreateDistrictDto[];
}