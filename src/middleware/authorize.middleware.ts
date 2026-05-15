import type { RequestHandler } from "express";
import { AppError } from "../shared/app-error";
import type { Role } from "../modules/users/user.model";

export const authorize =
  (allowedRoles: Role[]): RequestHandler =>
  (req, _res, next) => {
    if (!req.user) {
      throw new AppError(401, "UNAUTHENTICATED", "Authentication is required");
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new AppError(403, "FORBIDDEN", "You do not have permission to access this resource");
    }

    next();
  };
