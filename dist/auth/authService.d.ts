import { Register, Login } from "../types/auth";
export declare class AuthService {
    static Login(payload: Login): Promise<{
        token: string;
        role: import("@prisma/client").$Enums.Role;
    }>;
    static Register(payload: Register): Promise<{
        message: string;
    }>;
}
//# sourceMappingURL=authService.d.ts.map