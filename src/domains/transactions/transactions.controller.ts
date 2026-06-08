import { Body, Controller, Get, Post } from '@nestjs/common';

import { TransactionsService } from './transactions.service';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { User } from '../users/user.entity';
import { DropWithDTO } from './dtos/deop-with.dto';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { TransactionDTO } from './dtos/transaction.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@Controller({
  path: 'transactions',
  version: ['1'],
})
@ApiTags('transactions')
@ApiBearerAuth('Authorization')
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @Post('/deposit')
  deposit(@Body() body: DropWithDTO, @CurrentUser() user: User) {
    return this.transactionsService.deposit(body.amount, user);
  }

  @Post('/withdraw')
  withdraw(@Body() body: DropWithDTO, @CurrentUser() user: User) {
    return this.transactionsService.withdraw(body.amount, user);
  }

  @Get()
  @Serialize(TransactionDTO)
  getTransactions(@CurrentUser() user: User) {
    return this.transactionsService.getAllTransactions(user);
  }
}
