import { Controller } from '@nestjs/common';
import { UsersService } from './users.service';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { UserResponseDTO } from './dtos/user-response.dto';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@Controller({
  path: 'users',
  version: ['1'],
})
@Serialize(UserResponseDTO)
@ApiTags('users')
@ApiBearerAuth('Authorization')
export class UsersController {
  constructor(private usersService: UsersService) {}
}
