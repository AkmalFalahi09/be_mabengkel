import { OrderStatus } from "@prisma/client";

// Create new order
export type CreateOrder = {
  userId: string;
  tukangId?: string;
  description: string;
  location: string;
  status?: OrderStatus; // default PENDING
  scheduledAt?: Date;
  price?: number;
  receiptUrl?: string;
};

// Get single order by ID
export type GetOrderById = {
  id: string;
};

// Get orders with filter
export type GetOrder = {
  userId?: string;
  tukangId?: string;
  status?: OrderStatus;
};

// Update order (general update)
export type UpdateOrder = {
  id: string;
  userId?: string;
  tukangId?: string;
  description?: string;
  location?: string;
  status?: OrderStatus;
  scheduledAt?: Date;
  price?: number;
  receiptUrl?: string;
};

// Update only order status (accept / done / cancel)
export type UpdateOrderStatus = {
  id: string;
  status: OrderStatus;
  price?: number;
  receiptUrl?: string;
};

// Cancel order
export type CancelOrderDTO = {
  id: string;
};
