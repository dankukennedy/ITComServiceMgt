import { IsNotEmpty, IsString, MinLength,  } from "class-validator";

export class CreateMeterDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    name: string

}
