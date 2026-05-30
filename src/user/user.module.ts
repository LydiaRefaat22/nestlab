import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { LoggerService } from './logger.service';
import { LOGGER_SERVICE, USER_CONFIG } from './config/user.config';
import { User, UserSchema } from './schemas/user.schema';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    AuthModule,
  ],
  controllers: [UserController],
  providers: [
    UserService,
    {
      provide: LOGGER_SERVICE,
      useClass: LoggerService,
    },
    {
      provide: USER_CONFIG,
      useValue: {
        maxAge: 100,
        minAge: 18,
        allowedDomains: ['gmail.com', 'yahoo.com'],
      },
    },
  ],
  exports: [UserService],
})
export class UserModule {}