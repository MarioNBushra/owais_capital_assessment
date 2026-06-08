import { IsString, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateProductDTO {
  @ApiProperty({ description: 'Product price', required: false })
  @IsNumber()
  @IsOptional()
  price?: number;

  @ApiProperty({ description: 'Product name', required: false })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiProperty({ description: 'Owner/Merchant ID', required: false })
  @IsNumber()
  @IsOptional()
  ownerId?: number;

  @ApiProperty({ description: 'Product stock quantity', required: false })
  @IsNumber()
  @IsOptional()
  stock?: number;
}
