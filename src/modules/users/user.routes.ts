import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.middleware";
import { authorize } from "../../middleware/authorize.middleware";
import { validate } from "../../middleware/validate.middleware";
import { getUserById, listUsers } from "./user.controller";
import { listUsersQuerySchema, userIdParamsSchema } from "./user.schemas";

export const userRouter = Router();

userRouter.use(authenticate);
userRouter.get("/", authorize(["admin"]), validate({ query: listUsersQuerySchema }), listUsers);
userRouter.get("/:id", validate({ params: userIdParamsSchema }), getUserById);
