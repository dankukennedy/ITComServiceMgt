import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../../generated/prisma/index.js';

@Injectable()
export class PrismaService
    extends PrismaClient
    implements OnModuleInit, OnModuleDestroy {
    constructor (configService: ConfigService) {
        const connectionString =
            configService.get<string>('database.connectionString') ??
            configService.get<string>('DATABASE_URL');

        if (!connectionString) {
            throw new Error('DATABASE_URL or database.connectionString is not set');
        }

        const adapter = new PrismaPg({ connectionString });
        super({ adapter });
    }

    async onModuleInit(): Promise<void> {
        await this.$connect();
    }

    async onModuleDestroy(): Promise<void> {
        await this.$disconnect();
    }
}

// import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
// import { PrismaClient } from '../../generated/prisma/index.js';
// import { PrismaPg } from '@prisma/adapter-pg';

// @Injectable()
// export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
//     constructor () {
//         const connectionString = process.env.DATABASE_URL;
//         if (!connectionString) {
//             throw new Error('DATABASE_URL is not set');
//         }

//         const adapter = new PrismaPg({ connectionString });
//         super({ adapter });
//     }

//     async onModuleInit(): Promise<void>{
//         await this.$connect();
//     }

//     async onModuleDestroy(): Promise<void>{
//         await this.$disconnect()
//     }
// }