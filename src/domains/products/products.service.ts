import { Inject, Injectable } from '@nestjs/common';
import { CRUDService } from 'src/shared/services/crud.service';
import { Product } from './product.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Cache } from 'cache-manager';
import { User } from '../users/user.entity';

@Injectable()
export class ProductsService extends CRUDService<Product> {
  constructor(
    @InjectRepository(Product) private prepo: Repository<Product>,
    @Inject(CACHE_MANAGER)
    private readonly cacheManager: Cache,
  ) {
    super(prepo);
  }

  async findAllProducts(findManyOptions: FindManyOptions<Product>) {
    const cacheKey = 'products:all';
    const cached = await this.cacheManager.get<Product[]>(cacheKey);
    if (cached) {
      return cached; // return early, no DB hit
    }

    const products = await this.findMany(findManyOptions);

    await this.cacheManager.set(cacheKey, products, 300);

    return products;
  }

  async createProduct(data: Product) {
    const createdProduct = await this.create(data);
    await this.cacheManager.del('products:all');
    return createdProduct;
  }

  async updateProduct(id: number, data: Partial<Product>) {
    const updatedProduct = await this.update(id, data);
    await this.cacheManager.del('products:all');
    return updatedProduct;
  }

  async findOneProduct(id: number, currentUser?: User) {
    const cacheKey = `products:${id}`;
    const cached = await this.cacheManager.get<Product>(cacheKey);
    if (cached) {
      return cached; // return early, no DB hit
    }

    const where: any = { id };

    // If user is a merchant, they can only view their own products
    if (currentUser && currentUser.isMerchant) {
      where.owner = { id: currentUser.id };
    }
    const product = await this.findOneBy({ where: { id } });

    await this.cacheManager.set(cacheKey, product, 300);

    return product;
  }
}
