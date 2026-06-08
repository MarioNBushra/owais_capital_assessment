import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDTO } from './dtos/create-order.dto';
import { OrderDTO } from './dtos/order.dto';
import { Serialize } from 'src/shared/interceptors/serialize.interceptor';
import { CurrentUser } from 'src/shared/decorators/current-user.decorator';
import { User } from '../users/user.entity';
import {
  ApiBearerAuth,
  ApiBody,
  ApiTags,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { Order } from './order.entity';

@Controller({
  path: 'orders',
  version: ['1'],
})
@Serialize(OrderDTO)
@ApiTags('orders')
@ApiBearerAuth('Authorization')
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Create a new order' })
  @ApiBody({ type: CreateOrderDTO })
  @ApiResponse({
    status: 201,
    description: 'Order created successfully',
    type: OrderDTO,
  })
  @ApiResponse({ status: 400, description: 'Bad request' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async createOrder(
    @Body() createOrderDTO: CreateOrderDTO,
    @CurrentUser() currentUser: User,
  ): Promise<Order> {
    return this.ordersService.createOrder(createOrderDTO, currentUser.id);
  }

  @Get('merchant')
  @ApiOperation({ summary: 'Get all orders for merchant products' })
  @ApiResponse({
    status: 200,
    description: 'Orders retrieved successfully',
    type: [OrderDTO],
  })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async getMerchantOrders(@CurrentUser() currentUser: User): Promise<Order[]> {
    if (!currentUser.isMerchant) {
      return [];
    }
    return this.ordersService.getOrdersByMerchant(currentUser.id);
  }
}
