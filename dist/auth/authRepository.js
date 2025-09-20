"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthRepository = void 0;
const prisma_1 = require("../config/prisma");
class AuthRepository {
    static async create(data) {
        await prisma_1.prisma.user.create({ data });
    }
    static async getUser(data) {
        return await prisma_1.prisma.user.findUnique({ where: data });
    }
}
exports.AuthRepository = AuthRepository;
//# sourceMappingURL=authRepository.js.map