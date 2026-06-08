import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { typeOrmConfigs } from './config/db/db.conf';
import { ConfigModule } from '@nestjs/config';
import configs, { configsValidationSchema } from './config/env.conf';
import { CustomConfigService } from './shared/services/custom-config.service';
import { UserModule } from './domains/users/users.module';
import { AuthModule } from './domains/auth/auth.module';
import { JwtModule } from '@nestjs/jwt';
import { TransactionsModule } from './domains/transactions/transactions.module';
import { AccountsModule } from './domains/accounts/accounts.module';
import { ProductsModule } from './domains/products/products.module';
import { OrdersModule } from './domains/orders/orders.module';
import { CacheModule } from '@nestjs/cache-manager';
import * as redisStore from 'cache-manager-redis-store';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configs],
      validationSchema: configsValidationSchema,
    }),
    JwtModule.registerAsync({
      global: true,
      extraProviders: [CustomConfigService],
      inject: [CustomConfigService],
      useFactory: (config: CustomConfigService) => {
        return {
          secret: config.get('JWT_SECRET_KEY'),
          signOptions: {
            algorithm: 'HS256',
            expiresIn: '1y',
          },
        };
      },
    }),
    TypeOrmModule.forRootAsync(typeOrmConfigs),
    CacheModule.register({
      isGlobal: true,
      store: redisStore,
      host: 'localhost',
      port: 6379,
      ttl: 300, // default 5 minutes
    }),
    UserModule,
    AuthModule,
    TransactionsModule,
    AccountsModule,
    ProductsModule,
    OrdersModule,
  ],
  controllers: [AppController],
  providers: [CustomConfigService],
})
export class AppModule {}
