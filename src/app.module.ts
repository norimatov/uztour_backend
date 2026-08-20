import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { APP_GUARD, APP_FILTER, APP_INTERCEPTOR } from '@nestjs/core';

import databaseConfig from '@app/config/database.config';
import { JwtAuthGuard } from '@app/common/guards/jwt-auth.guard';
import { GlobalExceptionFilter } from '@app/common/filters/global-exception.filter';
import { TransformInterceptor } from '@app/common/interceptors/transform.interceptor';

import { AuthModule } from '@app/modules/auth/auth.module';
import { UsersModule } from '@app/modules/users/users.module';
import { PlacesModule } from '@app/modules/places/places.module';
import { CategoriesModule } from '@app/modules/categories/categories.module';
import { RegionsModule } from '@app/modules/regions/regions.module';
import { ReviewsModule } from '@app/modules/reviews/reviews.module';
import { BookingsModule } from '@app/modules/bookings/bookings.module';
import { EventsModule } from '@app/modules/events/events.module';
import { Models3dModule } from '@app/modules/models3d/models3d.module';
import { QrCodesModule } from '@app/modules/qrcodes/qrcodes.module';
import { AiAssistantModule } from '@app/modules/ai-assistant/ai-assistant.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [databaseConfig],
      envFilePath: ['.env'],
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => config.get('database'),
    }),
    // Global soʻrov chegarasi - kunlik/daqiqalik hujum (abuse) dan himoya
    ThrottlerModule.forRoot([
      { name: 'short', ttl: 1000, limit: 5 },
      { name: 'medium', ttl: 60000, limit: 100 },
    ]),
    EventEmitterModule.forRoot(),
    ScheduleModule.forRoot(),

    // Feature modullar
    AuthModule,
    UsersModule,
    CategoriesModule,
    RegionsModule,
    PlacesModule,
    ReviewsModule,
    BookingsModule,
    EventsModule,
    Models3dModule,
    QrCodesModule,
    AiAssistantModule,
  ],
  providers: [
    // Global JWT guard: default holatda hamma endpoint himoyalangan,
    // @Public() bilan belgilanganlar bundan mustasno.
    { provide: APP_GUARD, useClass: JwtAuthGuard },
    { provide: APP_GUARD, useClass: ThrottlerGuard },
    { provide: APP_FILTER, useClass: GlobalExceptionFilter },
    { provide: APP_INTERCEPTOR, useClass: TransformInterceptor },
  ],
})
export class AppModule {}
