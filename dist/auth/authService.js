"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const errorHandler_1 = require("../config/errorHandler");
const jwt_1 = require("../config/jwt");
const authSchema_1 = require("./authSchema");
const authRepository_1 = require("./authRepository");
const bcrypt_1 = __importDefault(require("bcrypt"));
class AuthService {
    static async Login(payload) {
        const userRequest = authSchema_1.AuthSchema.login.parse(payload);
        const user = await authRepository_1.AuthRepository.getUser({ email: userRequest.email });
        if (!user) {
            throw new errorHandler_1.ErrorHandler("User not found", 404);
        }
        const isValidPassword = await bcrypt_1.default.compare(userRequest.password, user.password);
        if (!isValidPassword) {
            throw new errorHandler_1.ErrorHandler("Invalid password", 401);
        }
        return { token: jwt_1.Jwt.createJWT(user.id, user.role), role: user.role };
    }
    static async Register(payload) {
        const userRequest = authSchema_1.AuthSchema.register.parse(payload);
        const user = await authRepository_1.AuthRepository.getUser({ email: userRequest.email });
        if (user) {
            throw new errorHandler_1.ErrorHandler("User already exists", 409);
        }
        const hashedPassword = await bcrypt_1.default.hash(userRequest.password, 10);
        await authRepository_1.AuthRepository.create({ email: userRequest.email, password: hashedPassword, name: userRequest.name });
        return { message: "User created successfully" };
    }
}
exports.AuthService = AuthService;
//# sourceMappingURL=authService.js.map