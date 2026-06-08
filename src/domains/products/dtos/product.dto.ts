import { Expose, Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { UserResponseDTO } from '../../users/dtos/user-response.dto';

export class ProductDTO {
  @Expose()
  id: number;

  @ApiProperty({ description: 'Product price' })
  @Expose()
  price: number;

  @ApiProperty({ description: 'Product name' })
  @Expose()
  name: string;

  @Expose()
  @Type(() => UserResponseDTO)
  owner: UserResponseDTO;

  @ApiProperty({ description: 'Product stock quantity' })
  @Expose()
  stock: number;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
