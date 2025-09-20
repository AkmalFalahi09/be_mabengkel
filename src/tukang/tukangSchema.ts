import z from "zod";
import { Category } from "@prisma/client";

export class TukangSchema {
  static readonly CREATE = z.object({
    name: z.string().min(1).max(100),
    category: z.nativeEnum(Category),
    price: z.number().int().positive(),
    status: z.boolean().default(true),
  });

  static readonly UPDATE = this.CREATE.partial().extend({
    id: z.string(),
  });

  static readonly GET_BY_ID = z.object({ id: z.string() });

  static readonly GET_TUKANG = z.object({
    name: z.string().optional(),
    category: z.nativeEnum(Category).optional(),
    status: z.boolean().optional(),
  });

  static readonly DELETE = z.object({ id: z.string() });
}
