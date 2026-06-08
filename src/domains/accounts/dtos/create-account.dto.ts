import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';
import { IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class CreateAccountDTO {
  @IsNumber()
  @IsOptional()
  @Expose()
  @ApiProperty()
  ownerId: number;
}
