import { Expose } from 'class-transformer';

export class OrderDTO {
  @Expose()
  id: number;

  @Expose()
  paymentMethod: string;

  @Expose()
  quantity: number;

  @Expose()
  totalPrice: number;

  @Expose()
  product: {
    id: number;
    name: string;
    price: number;
  };

  @Expose()
  user: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  };

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;
}
