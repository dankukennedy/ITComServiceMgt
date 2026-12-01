import { IsNotEmpty, IsString, IsUUID, MinLength } from "class-validator";

export class CreateDistrictDto {

  @IsString()
  @IsNotEmpty()
  @IsUUID()
  regionId:string

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string
}
