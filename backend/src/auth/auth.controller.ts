import { Body, Controller, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import type{ Request } from 'express'
import { LoginDto } from './dto/login.dto.js';
import { RefreshTokenDto } from './dto/refresh-tokens.dto.js';


@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}

//     @Post('signup')
//    async signup(@Req() req: Request){
//         return await this.authService.signUp();
//     }

    // POST Login
    @Post('login') //auth/login
    async login(@Req() req: Request, @Body() loginDto: LoginDto) {
        return this.authService.logIn(loginDto);
    }

    // POST Refresh Token
    @Post('refresh')
    async refreshTokens(@Body() refreshTokenDto: RefreshTokenDto) {
        return this.authService.refreshTokens(refreshTokenDto.refreshToken);
    }
}
