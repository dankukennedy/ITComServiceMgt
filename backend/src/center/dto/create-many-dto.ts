
import { ArrayMinSize, IsArray, ValidateNested } from "class-validator";
import { Type } from "class-transformer";
import { CreateCenterDto } from "./create-center.dto.js";


export class CreateManyCentersDto {
    @IsArray()
    @ArrayMinSize(1)
    @ValidateNested({ each: true })
    @Type(() => CreateCenterDto)
    centers: CreateCenterDto[];
}