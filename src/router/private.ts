import { Router } from "express";
import { TukangController } from "../tukang/tukangController";
import { authMiddleware } from "../middleware/authMiddleware";
import { OrderController } from "../order/orderController";

export const privateRouter = Router();

privateRouter.use(authMiddleware.auth)

privateRouter.post("/tukang/create", authMiddleware.authorization("ADMIN") ,TukangController.create)
privateRouter.put("/tukang", authMiddleware.authorization("ADMIN") ,TukangController.update)
privateRouter.get("/tukang", TukangController.getAll)
privateRouter.get("/tukang-detail", TukangController.getById)

privateRouter.get("/order-detail",  authMiddleware.authorization("ADMIN"),OrderController.findById)
privateRouter.delete("/cancel-Order", authMiddleware.authorization("USER") ,OrderController.update)
privateRouter.put("/update-order", authMiddleware.authorization("ADMIN") ,OrderController.update)
privateRouter.get("/history", authMiddleware.authorization("USER") ,OrderController.findAll)
privateRouter.post("/order", authMiddleware.authorization("USER") ,OrderController.create)