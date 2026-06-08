import { Injectable, BadRequestException } from '@nestjs/common';
import { CRUDService } from 'src/shared/services/crud.service';
import { Order } from './order.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { CreateOrderDTO } from './dtos/create-order.dto';
import { Product } from '../products/product.entity';
import { User } from '../users/user.entity';

@Injectable()
export class OrdersService extends CRUDService<Order> {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    @InjectRepository(Product) private productRepo: Repository<Product>,
    private dataSource: DataSource,
  ) {
    super(orderRepo);
  }

  async createOrder(
    createOrderDTO: CreateOrderDTO,
    userId: number,
  ): Promise<Order> {
    return this.dataSource.transaction(async (transactionalEntityManager) => {
      const product = await transactionalEntityManager.findOne(Product, {
        where: { id: createOrderDTO.productId },
      });

      if (!product) {
        throw new BadRequestException('Product not found');
      }

      if (product.stock < createOrderDTO.quantity) {
        throw new BadRequestException(
          `Insufficient stock. Available: ${product.stock}, Requested: ${createOrderDTO.quantity}`,
        );
      }

      const totalPrice = product.price * createOrderDTO.quantity;

      const order = transactionalEntityManager.create(Order, {
        paymentMethod: createOrderDTO.paymentMethod,
        quantity: createOrderDTO.quantity,
        totalPrice,
        product,
        user: { id: userId } as User,
      });

      const savedOrder = await transactionalEntityManager.save(Order, order);

      await transactionalEntityManager.update(
        Product,
        { id: createOrderDTO.productId },
        { stock: () => `stock - ${createOrderDTO.quantity}` },
      );

      return savedOrder;
    });
  }

  async getOrdersByMerchant(merchantId: number): Promise<Order[]> {
    const orders = await this.orderRepo
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.product', 'product')
      .leftJoinAndSelect('product.owner', 'owner')
      .leftJoinAndSelect('order.user', 'user')
      .where('product.ownerId = :merchantId', { merchantId })
      .orderBy('order.createdAt', 'DESC')
      .getMany();

    return orders;
  }
}
