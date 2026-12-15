import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuidv4 } from 'uuid'
import { PasswordService } from '../password/password.service.js';



@Injectable()
export class AuthService {
    constructor (
        private readonly prisma: PrismaService,
        private readonly passwordService: PasswordService,
        private readonly jwtService: JwtService
    ) { }

    async logIn(loginDto: LoginDto) {
        const { email, password } = loginDto;
        //TODO: Check user with email
        const user = await this.prisma.users.findUnique({
            where:{email}
        })
        //TODO: Check if user with email existed
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        //TODO: Check if password is correct
         const isPasswordValid = await this.passwordService.verifyPassword(
            user.password,
            password,
        );
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');

        }
        //TODO: Generate JWT token
        const tokens = await this.generateUserTokens(user.id.toString());
        return {
            ...tokens,
            userId: user.id,
        }
    }



    async refreshTokens(refreshToken: string) {
        //TODO: Find Token and refresh it
        const token = await this.prisma.refreshToken.findFirst({
            where: { token: refreshToken ,
            expiryDate: { gte: new Date() }
            },
        })
        //TODO: Check if Token exist
        if (!token) {
            throw new UnauthorizedException("Refresh Token is Invalid")
        }
        return this.generateUserTokens(token.userId)
    }


    async generateUserTokens(userId: string) {
        const accessToken = await this.jwtService.signAsync(
            { userId }, { expiresIn: '1h' }
        );
        const refreshToken = uuidv4() as string;

        await this.storeRefreshToken(refreshToken, userId)
        return {
            accessToken,
            refreshToken
        }
    }
    async storeRefreshToken(token: string, userId: string): Promise<void> {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 3);

        const existingToken = await this.prisma.refreshToken.findFirst({
            where: { userId },
        });

        if (existingToken) {
            await this.prisma.refreshToken.update({
                where: { id: existingToken.id },
                data: { token, expiryDate },
            });
        } else {
            await this.prisma.refreshToken.create({
                data: { userId, token, expiryDate },
            });
        }
    }
    async forgotPassword () {

    }

    async resetPassword (){

    }

    async requestPasswordReset(){

    }

    //Admin Zone
    async adminResetPassword(){

    }

}