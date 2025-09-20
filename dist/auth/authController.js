"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const authService_1 = require("./authService");
class AuthController {
    static async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const response = await authService_1.AuthService.Login({ email, password });
            res.status(200).json(response);
        }
        catch (err) {
            next(err);
        }
    }
    static async register(req, res, next) {
        try {
            const { email, password, name, phone } = req.body;
            const response = await authService_1.AuthService.Register({ email, password, name, phone });
            res.status(200).json(response);
        }
        catch (err) {
            next(err);
        }
    }
}
exports.AuthController = AuthController;
//# sourceMappingURL=authController.js.map