import { Module } from '@nestjs/common';
import { AccountsController } from './accounts.controller';
import { AccountsService } from './accounts.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Account } from './account.entity';
import { CustomConfigService } from 'src/shared/services/custom-config.service';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';
import { HashService } from 'src/shared/services/hash.service';

@Module({
  imports: [TypeOrmModule.forFeature([Account, User])],
  controllers: [AccountsController],
  providers: [AccountsService, CustomConfigService, UsersService, HashService],
  exports: [AccountsService],
})
export class AccountsModule {}
