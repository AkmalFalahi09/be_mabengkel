import { OrderStatus } from "@prisma/client";
export type CreateOrderDTO = {
    userId: string;
    description: string;
    location: string;
    scheduledAt?: Date;
};
export type GetOrderDTO = {
    id: string;
};
export type GetOrdersDTO = {
    userId?: string;
    tukangId?: string;
    status?: OrderStatus;
    search?: string;
};
export type UpdateOrderStatusDTO = {
    id: string;
    status: OrderStatus;
    price?: number;
    receiptUrl?: string;
};
export type CancelOrderDTO = {
    id: string;
};
//# sourceMappingURL=order.d.ts.map