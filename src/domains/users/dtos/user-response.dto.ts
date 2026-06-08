import { Exclude, Expose, Transform, plainToClass } from 'class-transformer';
import { Account } from 'src/domains/accounts/account.entity';
import { AccountDTO } from 'src/domains/accounts/dtos/account.dto';

export class UserResponseDTO {
  @Expose()
  id: number;

  @Expose()
  firstName: string;

  @Expose()
  middleName: string;

  @Expose()
  lastName: string;

  @Expose()
  email: string;

  @Expose()
  idIMG: string;

  @Exclude()
  password: string;

  @Expose()
  isMerchant: string;

  @Expose()
  @Transform(({ obj }) => obj.account && plainToClass(AccountDTO, obj.account))
  account: Account;
}
