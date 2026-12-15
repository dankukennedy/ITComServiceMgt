import {
    IsBoolean,
    IsEmail,
    IsEnum,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUUID,
    Matches,
    MinLength,
} from 'class-validator';
import { Role, Position } from '../../../generated/prisma/index.js';

export class CreateUserDto {
    @IsUUID()
    @IsOptional()
    regionId?: string;

    @IsUUID()
    @IsOptional()
    districtId?: string;

    @IsUUID()
    @IsOptional()
    centerId?: string;

    @IsString()
    @IsNotEmpty({ message: 'First name is required' })
    firstName: string;

    @IsString()
    @IsNotEmpty({ message: 'Last name is required' })
    lastName: string;

    @IsString()
    @IsOptional()
    otherName?: string;

    @IsEmail({}, { message: 'Please provide a valid email address' })
    @IsNotEmpty({ message: 'Email is required' })
    @MinLength(6)
    email: string;

    @IsString()
    @IsNotEmpty({ message: 'Password is required' })
    @MinLength(8, { message: 'Password must be at least 8 characters long' })
    @Matches(/^(?=.*[a-zA-Z])(?=.*[0-9])/, {
        message: 'Password must contain at least one letter and one number',
    })
    password: string;

    @IsString()
    @IsNotEmpty({ message: 'Contact is required' })
    contact: string;

    @IsString()
    @IsNotEmpty({ message: 'National ID is required' })
    nationalId: string;

    @IsString()
    @IsOptional()
    qualification?: string;

    @IsString()
    @IsOptional()
    discipline?: string;

    @IsString()
    @IsOptional()
    contactPersonName?: string;

    @IsString()
    @IsOptional()
    contactPersonContact?: string;

    @IsString()
    @IsOptional()
    avatar?: string;

    @IsString()
    @IsOptional()
    phoneNumber?: string;

    @IsString()
    @IsOptional()
    resume?: string;

    @IsBoolean()
    @IsOptional()
    isActive?: boolean;

    @IsString()
    @IsOptional()
    token?: string;

    @IsString()
    @IsOptional()
    certificate?: string;

    @IsString()
    @IsOptional()
    otherDocuments?: string;

    @IsEnum(Role)
    @IsOptional()
    role?: Role;

    @IsEnum(Position, { message: 'Position must be a valid Position enum value' })
    @IsNotEmpty({ message: 'Position is required' })
    position: Position;
}