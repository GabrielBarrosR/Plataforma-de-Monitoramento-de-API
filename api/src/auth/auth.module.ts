import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport'
import { JwtModule } from '@nestjs/jwt'
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { Account, AccountSchema } from './schemas/account.schema';
import { AuthService } from './services/auth.service';
import { JwtStrategy } from './strategy/jwt.strategy';
import { JwtAuthGuard } from './guard/auth.guard';
import { AuthController } from './controller/auth.controller';

@Module({
    imports: [PassportModule.register({defaultStrategy: 'jwt'}),
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (config: ConfigService) => ({
                secret: config.getOrThrow<string>('JWT_SECRET'),
                signOptions: {expiresIn: '1d'}
            })
        }),
    MongooseModule.forFeature([{
        name: Account.name,
        schema: AccountSchema
    }])],
    
    providers: [AuthService, JwtStrategy, JwtAuthGuard],
    controllers: [AuthController]
})
export class AuthModule {}
