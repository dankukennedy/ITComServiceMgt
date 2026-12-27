import { IsNotEmpty, IsString } from "class-validator";

export class CreateInternetDto {
    @IsString()
    @IsNotEmpty()
    name: string;
}
