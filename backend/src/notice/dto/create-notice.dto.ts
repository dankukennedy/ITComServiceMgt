import { IsNotEmpty, IsString } from "class-validator";

export class CreateNoticeDto {
    @IsString()
    @IsNotEmpty()
    name: string

    @IsString()
    @IsNotEmpty()
    description: string
}
