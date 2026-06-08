import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ProductsService } from './products.service';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { ProductDTO } from './dtos/product.dto';
import { PgFilterService } from 'src/shared/services/pg-filter.service';
import { MerchantGuard } from 'src/shared/guards/merchant.guard';
import { ApiBearerAuth, ApiBody, ApiTags } from '@nestjs/swagger';
import { QueryDTO } from 'src/shared/dtos/query.dto';
import { CreateProductDTO } from './dtos/create-product.dto';
import { UpdateProductDTO } from './dtos/update-product.dto';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { User } from '../users/user.entity';

@Controller({
  path: 'products',
  version: ['1'],
})
@Serialize(ProductDTO)
@ApiTags('products')
@ApiBearerAuth('Authorization')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  getAllProducts(@Query() query: QueryDTO, @CurrentUser() currentUser?: User) {
    const findOptions = new PgFilterService(query).exec();

    if (currentUser && currentUser.isMerchant) {
      findOptions.where = {
        ...findOptions.where,
        owner: { id: currentUser.id },
      };
    }

    return this.productsService.findAllProducts(findOptions);
  }

  @Get(':id')
  getProductById(@Param('id') id: number, @CurrentUser() currentUser?: User) {
    return this.productsService.findOneProduct(id, currentUser);
  }

  @Post()
  @UseGuards(MerchantGuard)
  @ApiBody({ type: CreateProductDTO })
  createProduct(
    @CurrentUser() currentUser: User,
    @Body() createProductDto: CreateProductDTO,
  ) {
    return this.productsService.create({
      ...createProductDto,
      owner: { id: currentUser.id } as User,
    });
  }

  @Patch(':id')
  @UseGuards(MerchantGuard)
  @ApiBody({ type: UpdateProductDTO })
  updateProduct(
    @Param('id') id: number,
    @Body() updateProductDto: UpdateProductDTO,
  ) {
    return this.productsService.update(id, updateProductDto);
  }
}
