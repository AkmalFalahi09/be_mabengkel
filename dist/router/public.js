"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publicRouter = void 0;
const express_1 = require("express");
const authController_1 = require("../auth/authController");
exports.publicRouter = (0, express_1.Router)();
exports.publicRouter.post("/login", authController_1.AuthController.login);
exports.publicRouter.post("/register", authController_1.AuthController.register);
//# sourceMappingURL=public.js.map