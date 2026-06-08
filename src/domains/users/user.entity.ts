import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

import { Transaction } from '../transactions/transaction.entity';
import { Account } from '../accounts/account.entity';
import { Order } from '../orders/order.entity';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: false })
  firstName: string;

  @Column({ nullable: false })
  middleName: string;

  @Column({ nullable: false })
  lastName: string;

  @Column({ nullable: false, unique: true })
  email: string;

  @Column({ nullable: false, length: 64 })
  password: string;

  @Column({ nullable: false })
  idIMG: string;

  @Column({ default: false })
  isMerchant: boolean;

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

  @OneToMany(
    () => Transaction,
    (transaction: Transaction) => transaction.createdBy,
  )
  transactions: Transaction[];

  @OneToOne(() => Account, (account: Account) => account.owner)
  account: Account;

  @OneToMany(() => Order, (order: Order) => order.user)
  orders: Order[];
}
