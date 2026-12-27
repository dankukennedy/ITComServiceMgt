import { IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreateDataDto {
    @IsString()
    @IsNotEmpty()
    @IsUUID()
    internetId: string;
}
