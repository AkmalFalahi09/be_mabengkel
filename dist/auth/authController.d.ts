import { NextFunction, Response } from "express";
import { UserRequest } from "../config/web";
export declare class AuthController {
    static login(req: UserRequest, res: Response, next: NextFunction): Promise<void>;
    static register(req: UserRequest, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=authController.d.ts.map