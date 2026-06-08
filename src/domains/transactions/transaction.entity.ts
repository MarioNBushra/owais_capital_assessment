import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { TransactionType } from './models/transaction-type.model';
import { TransactionStatus } from './models/transaction-status.model';
import { Account } from '../accounts/account.entity';

@Entity()
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'enum', enum: TransactionType })
  transactionType: TransactionType;

  @Column({ type: 'enum', enum: TransactionStatus })
  status: TransactionStatus;

  @Column({ type: 'numeric', precision: 12, scale: 2, nullable: false })
  amount: number;

  @ManyToOne(() => Account, (account: Account) => account.transactions, {
    nullable: false,
  })
  @JoinColumn({ name: 'accountId' })
  account: Account;

  @ManyToOne(() => User, (user: User) => user.transactions, { nullable: false })
  createdBy: User;

  @CreateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
  })
  createdAt: Date;

  @UpdateDateColumn({
    type: 'timestamp',
    default: () => 'CURRENT_TIMESTAMP(6)',
  })
  updatedAt: Date;
}
