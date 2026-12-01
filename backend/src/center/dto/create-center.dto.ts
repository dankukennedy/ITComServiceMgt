import { IsNotEmpty, IsString, IsUUID, MinLength } from "class-validator";

export class CreateCenterDto {

    @IsNotEmpty()
    @IsString()
    @IsUUID()
    districtId: string

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    name: string

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    address: string

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    gps : string

}
