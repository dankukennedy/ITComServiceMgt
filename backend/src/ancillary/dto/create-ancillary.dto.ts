import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateAncillaryDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    name:string
}
