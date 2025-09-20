import { NextFunction, RequestHandler, Response } from "express";
import { UserRequest } from "../config/web";
import { Role } from "@prisma/client";
export declare class authMiddleware {
    static auth(req: UserRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
    static authorization(...allowedRoles: Role[]): RequestHandler;
}
//# sourceMappingURL=authMiddleware.d.ts.map