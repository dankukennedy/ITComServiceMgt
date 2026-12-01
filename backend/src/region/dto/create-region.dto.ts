import { IsNotEmpty, IsString, MinLength,  } from "class-validator";

export class CreateRegionDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    name: string
}
