import { Controller, Post, Req } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import type{ Request } from 'express'


@Controller('auth')
export class AuthController {
    constructor(private readonly authService:AuthService){}

    @Post('signup')
   async signup(@Req() req: Request){
        return await this.authService.signUp();
    }

    @Post('signin')
    async signin(){
        return await this.authService.signIn()
    }
}
