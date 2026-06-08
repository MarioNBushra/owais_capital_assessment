import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { SignUpDTO } from './dtos/signup.dto';
import { HashService } from 'src/shared/services/hash.service';
import { JwtService } from '@nestjs/jwt';
import { plainToClass } from 'class-transformer';
import { TokenDTO } from './dtos/token.dto';
import { Account } from '../accounts/account.entity';
import { DataSource, EntityManager, Repository } from 'typeorm';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private dataSource: DataSource,
    private hashService: HashService,
    private jwtService: JwtService,
  ) {}

  async signUp(signupData: SignUpDTO)  {

    const user = await this.dataSource.transaction( async (manager: EntityManager) => {
      const user =  manager.create(User, {...signupData, password: await this.hashService.hash(signupData.password)});
      await manager.save(user);
      const account =  manager.create(Account, {
        owner: {id: user.id},
        accountNumber: Math.floor(100000000 + Math.random() * 900000000).toString(),
      });
      
      await manager.save(account);
      return user;

    });
   
    return user;

  }

  async signIn(email: string, password: string) {
    const user = await this.usersService.findOneBy({ where: { email } });

    if (!user) throw new UnauthorizedException('Invalid email or password');

    const isValidPassword = await this.hashService.compare(
      user.password,
      password,
    );

    if (!isValidPassword)
      throw new UnauthorizedException('Invalid email or password');

    const payload = plainToClass(
      TokenDTO,
      { ...user },
      { excludeExtraneousValues: true },
    );

    const token = await this.jwtService.signAsync({ ...payload });
    return { user: payload, token };
  }
}
