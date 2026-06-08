import { Expose, Transform, plainToClass } from 'class-transformer';
import { TransactionType } from '../models/transaction-type.model';
import { TransactionStatus } from '../models/transaction-status.model';
import { User } from 'src/domains/users/user.entity';
import { Account } from 'src/domains/accounts/account.entity';
import { UserResponseDTO } from 'src/domains/users/dtos/user-response.dto';

export class TransactionDTO {
  @Expose()
  id: number;

  @Expose()
  transactionType: TransactionType;

  @Expose()
  status: TransactionStatus;

  @Expose()
  amount: number;

  @Expose()
  @Transform(
    ({ obj: { createdBy } }) =>
      createdBy && {
        id: createdBy.id,
        isAdmin: createdBy.admin,
        name: `${createdBy.firstName} ${createdBy.lastName}`,
      },
  )
  createdBy: User;

  @Expose()
  @Transform(
    ({ obj: { account } }) =>
      account && {
        id: account.id,
        accountNumber: account.accountNumber,
        owner: plainToClass(UserResponseDTO, account.owner, {
          excludeExtraneousValues: true,
        }),
      },
  )
  account: Account;

  @Expose()
  @Transform(({ obj: { createdAt } }) => createdAt)
  createdAt: Date;
}
