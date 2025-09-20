import { NextFunction, Response } from "express";
import { UserRequest } from "../config/web";
import { TukangService } from "./tukangService";
import { Category } from "@prisma/client";

export class TukangController {
  static async create(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const payload = req.body;
      const tukang = await TukangService.createTukang(payload);
      res.status(201).json({ message: "Tukang created", data: tukang });
    } catch (e) {
      next(e);
    }
  }

  static async update(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const payload = req.body;
      const tukang = await TukangService.updateTukang(payload);
      res.status(200).json({ message: "Tukang updated", data: tukang });
    } catch (e) {
      next(e);
    }
  }

  static async getById(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.query as { id: string };
      const tukang = await TukangService.getTukangById(id);
      res.status(200).json(tukang);
    } catch (e) {
      next(e);
    }
  }

  static async getAll(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const { name, category, status } = req.query as {
        name?: string;
        category?: Category;
        status?: boolean;
      };
      const tukangs = await TukangService.getTukangs({ name, category, status });
      res.status(200).json(tukangs);
    } catch (e) {
      next(e);
    }
  }

  static async delete(req: UserRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.query as { id: string };
      await TukangService.deleteTukang(id);
      res.status(200).json({ message: "Tukang deleted" });
    } catch (e) {
      next(e);
    }
  }
}
