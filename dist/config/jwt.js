"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Jwt = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class Jwt {
    static createJWT(uuid, role) {
        return jsonwebtoken_1.default.sign({ uuid, role }, 'ini rahasia', { expiresIn: '1d' });
    }
}
exports.Jwt = Jwt;
//# sourceMappingURL=jwt.js.map