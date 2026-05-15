import { Router } from "express";
import { authenticate } from "../../middleware/authenticate.middleware";
import { authRateLimiter } from "../../middleware/rate-limit.middleware";
import { validate } from "../../middleware/validate.middleware";
import { asyncHandler } from "../../shared/async-handler";
import { login, me, register } from "./auth.controller";
import { loginSchema, registerSchema } from "./auth.schemas";

export const authRouter = Router();

authRouter.post("/register", authRateLimiter, validate({ body: registerSchema }), asyncHandler(register));
authRouter.post("/login", authRateLimiter, validate({ body: loginSchema }), asyncHandler(login));
authRouter.get("/me", authenticate, me);
