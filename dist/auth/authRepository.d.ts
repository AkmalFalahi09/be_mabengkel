import { Prisma, User } from "@prisma/client";
export declare class AuthRepository {
    static create(data: Prisma.UserCreateInput): Promise<void>;
    static getUser(data: Prisma.UserWhereUniqueInput): Promise<User | null>;
}
//# sourceMappingURL=authRepository.d.ts.map