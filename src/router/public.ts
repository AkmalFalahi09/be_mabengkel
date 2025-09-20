import { Router } from "express";
import { AuthController } from "../auth/authController";

export const publicRouter = Router();

publicRouter.post("/login", AuthController.login);
publicRouter.post("/register", AuthController.register);