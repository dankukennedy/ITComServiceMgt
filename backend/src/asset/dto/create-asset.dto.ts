import { IsNotEmpty, IsString, MinLength } from "class-validator";

export class CreateAssetDto {
    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    name: string

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    type: string
}
