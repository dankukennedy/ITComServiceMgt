import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, Matches, MinLength } from "class-validator";

 export class CreateUserDto {
     @IsString()
     @IsNotEmpty()
     centerId: string

    @IsString()
    @IsNotEmpty()
    firstName: string;

    @IsString()
    @IsNotEmpty()
    lastName: string;

    @IsString()
    @IsOptional()
    otherName?: string;

    @IsEmail()
    @IsNotEmpty()
    @MinLength(6)
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    @Matches(/^(?=.*[a-zA-Z])(?=.*[0-9])/, { message: 'Password must be at least 8 characters long and contain at least one letter and one number', })
    password: string;

    @IsString()
    @IsOptional()
    contact: string;

    @IsString()
    @IsOptional()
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
    @IsNotEmpty({ message: 'isActive is required' })
    isActive: boolean;

    @IsString()
    @IsOptional()
    token?: string;

    @IsString()
    @IsOptional()
    certificate?: string;

    @IsString()
    @IsOptional()
    otherDocuments?: string;

    @IsEnum(['SUPER_ADMIN', 'ADMIN', 'USER', 'MANAGER'], { message: 'Role must be either SUPER_ADMIN, ADMIN, USER, or MANAGER' })
    @IsNotEmpty({ message: 'Role is required' })
    role: 'SUPER_ADMIN' | 'ADMIN' | 'USER' | 'MANAGER';

    @IsEnum(['CENTER_MANAGER', 'ASSISTANT_CENTER_MANAGER', 'VOLUNTEER', 'STAFF', 'INTERN', 'NSS'])
    @IsNotEmpty({ message: 'Position is required' })
    position: 'CENTER_MANAGER' | 'ASSISTANT_CENTER_MANAGER' | 'VOLUNTEER' | 'STAFF' | 'INTERN' | 'NSS';
}