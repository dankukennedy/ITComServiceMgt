import { IsNotEmpty, IsString, MinLength,} from "class-validator";

export class CreateTrainingDto {
    @IsNotEmpty()
    @IsString()
    name: string

    @IsNotEmpty()
    @IsString()
    sponsors: string

    @IsNotEmpty()
    @IsString()
    @MinLength(3)
    description: string

    @IsNotEmpty()
    @IsString()
    startDate: string

    @IsNotEmpty()
    @IsString()
    endDate: string
}
