import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => {
        return {
          secret: configService.get<string>('JWT_SECRET') || 'my-key',
          signOptions: {
            expiresIn: '7d'
          }
        }
      },
      inject: [ConfigService],
      global: true
    }),
    MongooseModule.forRoot(process.env.MONGODB_URL || 'mongodb://root:123456@localhost:27017/wwzhidao?authSource=admin'),
    UserModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
