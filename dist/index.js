"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const public_1 = require("./router/public");
const errorMiddleware_1 = require("./middleware/errorMiddleware");
// import { privateRouter } from './router/private.router'
const cors_1 = __importDefault(require("cors"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cors_1.default)({ origin: '*' }));
app.use(public_1.publicRouter);
// app.use(privateRouter)
app.use(errorMiddleware_1.ErrorMiddleware);
app.listen(3000, () => console.log('Server running on port 3000'));
//# sourceMappingURL=index.js.map