"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class authMiddleware {
    static async auth(req, res, next) {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }
        jsonwebtoken_1.default.verify(token, "ini rahasia", (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: "Unauthorized" });
            }
            req.user = decoded;
            next();
        });
    }
    static authorization(...allowedRoles) {
        return (req, res, next) => {
            if (!req.user || !allowedRoles.includes(req.user.role)) {
                return res.status(403).json({ success: false, data: [], message: 'Not Allowed' });
            }
            else {
                next();
            }
        };
    }
    ;
}
exports.authMiddleware = authMiddleware;
//# sourceMappingURL=authMiddleware.js.map