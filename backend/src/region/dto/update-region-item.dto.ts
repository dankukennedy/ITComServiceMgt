import { IsInt, IsOptional, IsString, MinLength } from 'class-validator';

export class UpdateRegionItemDto {
    @IsInt()
    id: string;

    @IsOptional()
    @IsString()
    @MinLength(1)
    name?: string;
}