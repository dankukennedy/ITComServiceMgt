import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../database/database.service.js';
import { LoginDto } from './dto/login.dto.js';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuidv4 } from 'uuid'


@Injectable()
export class AuthService {
    constructor (
        private readonly prisma: PrismaService,
        private readonly jwtService: JwtService
    ) { }

    async signUp() {
        return { message: 'User signed up successfully' };
    }

    // async login() {
        
    //     //TODO: Check if user exists
    //     const user = await this.UserModel.findOne({ email });
    //     if (!user) {
    //         throw new UnauthorizedException('Invalid credentials');
    //     }
    //     //TODO: Check if password is correct
    //     const isPasswordValid = await bcrypt.compare(password, user.password);
    //     if (!isPasswordValid) {
    //         throw new UnauthorizedException('Invalid credentials');
    //     }
    //     //TODO: Generate JWT token

    //     const tokens = await this.generateUserTokens(user._id.toString());
    //     return {
    //         ...tokens,
    //         userId: user._id,
    //     }
    // }
    async signIn(loginDto: LoginDto) {
        const { email, password } = loginDto;
        //TODO: Check user with email
        const user = await this.prisma.users.findFirst({
            where:{email}
        })
        //TODO: Check if user with email existed
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        //TODO: Check if password is correct
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid credentials');
        }
        return { message: 'User signed in successfully' };
    }



    async refreshTokens(refreshToken: string) {
        const token = await this.prisma.refreshToken.findFirst({
            where: { token: refreshToken ,
            expiryDate: { gte: new Date() }
            },
        })

        if (!token) {
            throw new UnauthorizedException("Refresh Token is Invalid")
        }
        return this.generateUserTokens(token.userId)
    }


    async generateUserTokens(userId: any) {
        const accessToken = await this.jwtService.signAsync(
            { userId }, { expiresIn: '1h' }
        );
        const refreshToken = uuidv4();

        await this.storeRefreshToken(refreshToken, userId)
        return {
            accessToken,
            refreshToken
        }
    }

    async storeRefreshToken(token: string, userId: string): Promise<void> {
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 3);
        const userToken = await this.prisma.refreshToken.findFirst({
            where:{userId}
        })
        if (!userToken) throw new NotFoundException(`User with token not found`)
        await this.prisma.refreshToken.update({
            where:{id:userToken.id},
            data:{expiryDate,token,//upsert: true
            }
        })
    }

}