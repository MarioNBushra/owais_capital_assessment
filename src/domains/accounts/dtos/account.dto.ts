import { Expose, Transform } from 'class-transformer';
import { User } from 'src/domains/users/user.entity';

export class AccountDTO {
  @Expose()
  id: number;

  @Expose()
  accountNumber: string;

  @Expose()
  balance: number;

  @Transform(
    ({ obj }) =>
      obj.owner && {
        id: obj.owner.id,
        fullName: `${obj.owner.firstName} ${obj.owner.middleName} ${obj.owner.lastName}`,
        email: obj.owner.email,
      },
  )
  @Expose()
  owner?: Partial<User>;

  @Expose()
  @Transform(({ obj: { transactions } }) =>
    transactions ? transactions.length : 0,
  )
  transactionCount?: number;
}
