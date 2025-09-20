import { PrismaClient } from "@prisma/client";
import { CreateOrderInput, UpdateOrderStatusInput } from "./orderSchema";

const prisma = new PrismaClient();

export class OrderRepository {
  static async create(data: CreateOrderInput) {
    return prisma.order.create({ data });
  }

  static async findAll() {
    return prisma.order.findMany({
      include: { tukang: true }, // ikutkan data tukang
    });
  }

  static async findById(id: string) {
    return prisma.order.findUnique({
      where: { id },
      include: { tukang: true },
    });
  }

  static async updateStatus(data: UpdateOrderStatusInput) {
    return prisma.order.update({
      where: { id: data.id },
      data: { status: data.status },
    });
  }

  static async delete(id: string) {
    return prisma.order.delete({ where: { id } });
  }
}
