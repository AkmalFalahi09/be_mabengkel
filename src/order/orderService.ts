import { OrderRepository } from "./orderRepository";
import { CreateOrderInput, UpdateOrderStatusInput } from "./orderSchema";

export class OrderService {
  static async createOrder(data: CreateOrderInput) {
    return await OrderRepository.create(data);
  }

  static async getAllOrders() {
    return await OrderRepository.findAll();
  }

  static async getOrderById(id: string) {
    const order = await OrderRepository.findById(id);
    if (!order) throw new Error("Order tidak ditemukan");
    return order;
  }

  static async updateOrderStatus(data: UpdateOrderStatusInput) {
    return await OrderRepository.updateStatus(data);
  }

  static async cancelOrder(id: string) {
    return await OrderRepository.updateStatus({ id, status: "CANCELLED" });
  }

  static async deleteOrder(id: string) {
    return await OrderRepository.delete(id);
  }
}
