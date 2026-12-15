import { Module } from '@nestjs/common';
import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';
import { PrismaModule } from '../database/database.module.js';
import { PasswordModule } from '../password/password.module.js';


@Module({
    imports: [PrismaModule, PasswordModule],
    controllers: [AuthController],
    providers: [AuthService],
})
export class AuthModule {}
