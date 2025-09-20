import { Request, Response } from "express";
import { OrderService } from "./orderService";

export class OrderController {
  static async create(req: Request, res: Response) {
    try {
      const payload = req.body; // data order dari body
      const result = await OrderService.createOrder(payload);

      res.status(201).json({
        message: "Order berhasil dibuat",
        data: result,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async findAll(req: Request, res: Response) {
    try {
      const result = await OrderService.getAllOrders();

      res.status(200).json({
        message: "List semua order",
        data: result,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async findById(req: Request, res: Response) {
    try {
      const { id } = req.params; // id order
      const result = await OrderService.getOrderById(String(id));

      res.status(200).json({
        message: "Detail order ditemukan",
        data: result,
      });
    } catch (error: any) {
      res.status(404).json({ message: error.message });
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const payload = req.body; // data update order
      const result = await OrderService.updateOrderStatus(payload);

      res.status(200).json({
        message: "Order berhasil diupdate",
        data: result,
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await OrderService.deleteOrder(String(id));

      res.status(200).json({
        message: "Order berhasil dihapus",
      });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
  }
}
