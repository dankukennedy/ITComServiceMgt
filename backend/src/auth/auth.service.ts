import { Injectable } from '@nestjs/common';
import { PrismaService } from '../database/database.service.js';


@Injectable()
export class AuthService {
    constructor (private readonly prisma: PrismaService) {}

    async signUp() {
        return { message: 'User signed up successfully' };
    }
    async  signIn() {
        return { message: 'User signed in successfully' };
    }
}