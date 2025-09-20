import { Role } from "@prisma/client";
import { Request } from "express";
export interface UserRequest extends Request {
    user?: {
        id: string;
        role: Role;
    };
}
//# sourceMappingURL=web.d.ts.map