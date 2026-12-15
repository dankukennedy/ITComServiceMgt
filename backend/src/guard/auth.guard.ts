import {
    Injectable,
    CanActivate,
    ExecutionContext,
    UnauthorizedException,
    Logger,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { IS_PUBLIC_KEY } from '../decorator/public.decorator.js';
import { PrismaService } from '../database/database.service.js';
import { Role } from '../../generated/prisma/index.js';

export interface ActiveUser {
    id: string;
    role: Role;
    regionId: string | null;
    districtId: string | null;
    centerId: string | null;
}

@Injectable()
export class AuthGuard implements CanActivate {
    constructor (
        private readonly jwtService: JwtService,
        private readonly reflector: Reflector,
        private readonly prisma: PrismaService,
    ) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
            context.getHandler(),
            context.getClass(),
        ]);
        if (isPublic) return true;

        const request = context
            .switchToHttp()
            .getRequest<Request & { user?: ActiveUser; userId?: string }>();
        const token = this.extractTokenFromHeader(request);

        if (!token) {
            throw new UnauthorizedException('Invalid Token');
        }

        try {
            const payload = await this.jwtService.verifyAsync<{ userId?: string; sub?: string }>(token);
            const userId = payload.userId ?? payload.sub;
            if (!userId) {
                throw new UnauthorizedException('Invalid Token');
            }

            const user = await this.prisma.users.findUnique({
                where: { id: userId },
                select: {
                    id: true,
                    role: true,
                    regionId: true,
                    districtId: true,
                    centerId: true,
                    isActive: true,
                },
            });

            if (!user || !user.isActive) {
                throw new UnauthorizedException('User inactive or not found');
            }

            request.userId = user.id;
            request.user = {
                id: user.id,
                role: user.role,
                regionId: user.regionId,
                districtId: user.districtId,
                centerId: user.centerId,
            };
        } catch (error: unknown) {
            if (error instanceof UnauthorizedException) throw error;
            const errorMessage = error instanceof Error ? error.message : String(error);
            Logger.error(errorMessage);
            throw new UnauthorizedException('Invalid Token');
        }

        return true;
    }

    private extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers.authorization?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}