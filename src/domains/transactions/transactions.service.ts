import {
  BadRequestException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Transaction as TransEntity } from './transaction.entity';
import { StripeService } from 'src/shared/services/stripe.service';
import { AccountsService } from '../accounts/accounts.service';
import {
  DataSource,
  EntityManager,
  FindManyOptions,
  In,
  Repository,
} from 'typeorm';
import { TransactionStatus } from './models/transaction-status.model';
import { TransactionType } from './models/transaction-type.model';
import { User } from '../users/user.entity';
import { CRUDService } from 'src/shared/services/crud.service';
import { UsersService } from '../users/users.service';

@Injectable()
export class TransactionsService extends CRUDService<TransEntity> {
  constructor(
    @InjectRepository(TransEntity) private trepo: Repository<TransEntity>,
    @Inject(UsersService) private usersService: UsersService,
    private dataSource: DataSource,
    private stripeService: StripeService,
    private accountsService: AccountsService,
  ) {
    super(trepo);
  }

  async deposit(depositAmount: number, user: User) {
    const account = await this.accountsService.findOneBy({
      where: { owner: { id: user.id } },
      relations: { owner: true },
    });

    if (account.owner.id !== user.id)
      throw new UnauthorizedException(
        "you can't make a deposit session to any account but for yours only",
      );

    return await this.dataSource.transaction(async (manager: EntityManager) => {
      const transaction = await manager.save(TransEntity, {
        status: TransactionStatus.SUCCESS,
        transactionType: TransactionType.DEPOSIT,
        createdBy: user,
        amount: depositAmount,
        account: account,
      });

      console.log('transaction created', transaction);

      account.balance = +account.balance + +depositAmount;

      console.log('account balance updated', account);
      await manager.save(account);

      return transaction;
    });
  }

  async withdraw(withdrawAmount: number, user: User) {
    const account = await this.accountsService.findOneBy({
      where: { owner: { id: user.id } },
      relations: { owner: true },
    });

    if (account.owner.id !== user.id)
      throw new UnauthorizedException(
        "you can't make a withdrawal from any account but your own only",
      );

    if (account.balance < withdrawAmount)
      throw new BadRequestException('insufficient balance for withdrawal');

    return await this.dataSource.transaction(async (manager: EntityManager) => {
      const transaction = await manager.save(TransEntity, {
        status: TransactionStatus.SUCCESS,
        transactionType: TransactionType.WITHDRAW,
        createdBy: user,
        amount: withdrawAmount,
        account: account,
      });

      account.balance = +account.balance - +withdrawAmount;
      await manager.save(account);

      return transaction;
    });
  }

  async getAllTransactions(user: User) {
    const account = await this.accountsService.findOneBy({
      where: { owner: { id: user.id } },
      relations: { owner: true },
    });

    if (!account)
      throw new NotFoundException('account not found for this user');

    return await this.findMany({
      where: { createdBy: { id: user.id } },
      relations: {
        createdBy: true,
        account: true,
      },
      order: {
        createdAt: 'DESC',
      },
    } as FindManyOptions<TransEntity>);
  }
}
