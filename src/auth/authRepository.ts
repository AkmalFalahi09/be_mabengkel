import { Prisma, User } from "@prisma/client";
import { prisma } from "../config/prisma";

export class AuthRepository {
   
    static async create(data: Prisma.UserCreateInput) {
        await prisma.user.create({ data });
    }

    static async getUser(data: Prisma.UserWhereUniqueInput): Promise<User | null> {
        return await prisma.user.findUnique({ where: data });
    }

}