import { IsNotEmpty, IsString } from "class-validator";

export class CreateGalleryDto {
    @IsString()
    @IsNotEmpty()
     name: string

    @IsString()
    @IsNotEmpty()
     roomId: string

    @IsString()
    @IsNotEmpty()
     roomUrl: string
}
