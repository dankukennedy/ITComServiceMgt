import { Injectable } from '@nestjs/common';
import * as argon2 from 'argon2';

type Argon2HashOptions = NonNullable<Parameters<typeof argon2.hash>[1]>;

@Injectable()
export class PasswordService {
    private readonly options: Argon2HashOptions = {
        type: argon2.argon2id,
        memoryCost: 19456, // 19 MiB (OWASP minimum baseline)
        timeCost: 2,
        parallelism: 1,
    };

    async hashPassword(password: string): Promise<string> {
        return argon2.hash(password, this.options);
    }

    async verifyPassword(hash: string, password: string): Promise<boolean> {
        return argon2.verify(hash, password);
    }
}