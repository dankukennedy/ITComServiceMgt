import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { UserModule } from './user/user.module.js';
import { AuthModule } from './auth/auth.module.js';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { PrismaModule } from './database/database.module.js';
import { RegionModule } from './region/region.module.js';
import { DistrictModule } from './district/district.module.js';
import { CenterModule } from './center/center.module.js';
import { WaterModule } from './water/water.module.js';
import { PowerModule } from './power/power.module.js';
import { ItemModule } from './item/item.module.js';
import { NoticeModule } from './notice/notice.module.js';
import { TrainingModule } from './training/training.module.js';
import { InternetModule } from './internet/internet.module.js';
import { DataModule } from './data/data.module.js';
import { ComplainModule } from './complain/complain.module.js';
import { ReportModule } from './report/report.module.js';
import { AttendanceModule } from './attendance/attendance.module.js';
import { ParticipantModule } from './participant/participant.module.js';
import { InventoryModule } from './inventory/inventory.module.js';
import { PowerBillModule } from './power-bill/power-bill.module.js';
import { WaterBillModule } from './water-bill/water-bill.module.js';
import { InteriorGalleryModule } from './interior-gallery/interior-gallery.module.js';
import { ExteriorGalleryModule } from './exterior-gallery/exterior-gallery.module.js';
import { MessagesModule } from './messages/messages.module.js';
import { AiChatBotModule } from './ai-chat-bot/ai-chat-bot.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend',
    }),
    UserModule,
    PrismaModule,
    AuthModule,
    RegionModule,
    DistrictModule,
    CenterModule,
    WaterModule,
    PowerModule,
    ItemModule,
    NoticeModule,
    TrainingModule,
    InternetModule,
    DataModule,
    ComplainModule,
    ReportModule,
    AttendanceModule,
    ParticipantModule,
    InventoryModule,
    PowerBillModule,
    WaterBillModule,
    InteriorGalleryModule,
    ExteriorGalleryModule,
    MessagesModule,
    AiChatBotModule,
  ],
  controllers: [AppController, AuthController],
  providers: [AppService, AuthService],
})
export class AppModule {}
