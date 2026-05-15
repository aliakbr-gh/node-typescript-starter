import { Router } from "express";
import { authRouter } from "./modules/auth/auth.routes";
import { userRouter } from "./modules/users/user.routes";

export const routes = Router();

routes.use("/auth", authRouter);
routes.use("/users", userRouter);
