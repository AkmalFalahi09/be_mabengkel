import { z } from "zod";
import { OrderStatus } from "@prisma/client"; // Prisma’s enum

export const createOrderSchema = z.object({
  userId: z.string().uuid(),
  mechanicId: z.string().uuid(),
  status: z.nativeEnum(OrderStatus).default(OrderStatus.PENDING), // ✅
  description: z.string().min(1, "Description is required"),
  location: z.string().min(1, "Location is required"),
});

export const updateOrderStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.nativeEnum(OrderStatus), // ✅
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
