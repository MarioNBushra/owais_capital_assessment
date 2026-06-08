import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AccountsService } from './accounts.service';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { AccountDTO } from './dtos/account.dto';
import { FindOneOptions } from 'typeorm';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { User } from '../users/user.entity';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';

@Controller({
  path: 'accounts',
  version: ['1'],
})
@Serialize(AccountDTO)
@ApiTags('accounts')
@ApiBearerAuth('Authorization')
export class AccountsController {
  constructor(private accountsService: AccountsService) {}

  @Get('/me')
  getCurrentUserAccount(@CurrentUser() currentUser: User) {
    return this.accountsService.findOneBy({
      where: { owner: { id: currentUser.id } },
    } as FindOneOptions);
  }
}
