import { ErrorHandler } from "../config/errorHandler";
import { Jwt } from "../config/jwt";
import { Register, Login } from "../types/auth";
import { AuthSchema } from "./authSchema";
import { AuthRepository } from "./authRepository";
import bcrypt from "bcrypt";

export class AuthService {

    static async Login(payload: Login) {

        const userRequest = AuthSchema.login.parse(payload);

        const user = await AuthRepository.getUser({ email: userRequest.email });

        if (!user) {
            throw new ErrorHandler("User not found", 404);
        }

        const isValidPassword = await bcrypt.compare(userRequest.password, user.password);

        if (!isValidPassword) {
            throw new ErrorHandler("Invalid password", 401);
        }

        return { token: Jwt.createJWT(user.id, user.role), role: user.role };
    }
    
    static async Register(payload: Register) {

        const userRequest = AuthSchema.register.parse(payload);

        const user = await AuthRepository.getUser({ email: userRequest.email }) as Register;

        if (user) {
            throw new ErrorHandler("User already exists", 409);
        }

        const hashedPassword = await bcrypt.hash(userRequest.password, 10);

        await AuthRepository.create({ email: userRequest.email, password: hashedPassword, name: userRequest.name });

        return { message: "User created successfully" };
    }

}