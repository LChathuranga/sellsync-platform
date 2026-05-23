import { Module } from '@nestjs/common'
import { HealthController } from './health/health.controller'
import { AuthModule } from './auth/auth.module'
import { ConfigModule } from '@nestjs/config/dist/config.module'
import { JwtModule } from '@nestjs/jwt'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    JwtModule.register({}),
    AuthModule,
  ],
  controllers: [HealthController],
  providers: [],
})
export class AppModule {}
