import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Transaction } from '../transactions/transaction.entity';

@Entity()
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'numeric',
    precision: 12,
    scale: 2,
    default: () => '0',
  })
  balance: number;

  @Column({ unique: true, nullable: false })
  accountNumber: string;

  @OneToOne(() => User, (user: User) => user.account, { nullable: false })
  @JoinColumn({ name: 'ownerId' })
  owner: User;

  @OneToMany(
    () => Transaction,
    (transaction: Transaction) => transaction.account,
  )
  transactions: Transaction[];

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
