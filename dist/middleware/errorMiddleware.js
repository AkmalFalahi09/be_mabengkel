"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ErrorMiddleware = void 0;
const zod_1 = require("zod");
const errorHandler_1 = require("../config/errorHandler");
const ErrorMiddleware = (err, req, res, next) => {
    if (err instanceof errorHandler_1.ErrorHandler) {
        res.status(err.code).json({ message: err.message });
    }
    else if (err instanceof zod_1.ZodError) {
        res.status(400).json({ message: err });
    }
    else {
        console.error(err);
        res.status(500).json({ message: "Internal server error" });
    }
};
exports.ErrorMiddleware = ErrorMiddleware;
//# sourceMappingURL=errorMiddleware.js.map