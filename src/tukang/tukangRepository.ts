import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { GetTukang } from "../types/tukang";

export class TukangRepository {
  static async create(data: Prisma.TukangCreateInput) {
    return prisma.tukang.create({ data });
  }

  static async findOne(where: Prisma.TukangWhereUniqueInput) {
    return prisma.tukang.findUnique({ where });
  }

  static async findFirst(where: Prisma.TukangWhereInput) {
    return prisma.tukang.findFirst({ where });
  }

  static async findMany(where: GetTukang) {
    return prisma.tukang.findMany({
      where: {
        ...(where.name && { name: where.name }),
        ...(where.category && { category: where.category }),
        ...(where.status !== undefined && { status: where.status }),
      },
      orderBy: { createdAt: "desc" },
    });
  }

  static async update(where: Prisma.TukangWhereUniqueInput, data: Prisma.TukangUpdateInput) {
    return prisma.tukang.update({ where, data });
  }

  static async delete(where: Prisma.TukangWhereUniqueInput) {
    return prisma.tukang.delete({ where });
  }
}
