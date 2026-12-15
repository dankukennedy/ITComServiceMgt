import { Module } from '@nestjs/common';
import { UserService } from './user.service.js';
import { UserController } from './user.controller.js';
import { PrismaModule } from '../database/database.module.js';
import { PasswordModule } from '../password/password.module.js';



@Module({
  imports: [PrismaModule, PasswordModule],
  controllers: [UserController],
  providers: [UserService],
})
export class UserModule {}
