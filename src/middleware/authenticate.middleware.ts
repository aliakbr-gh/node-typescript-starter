import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../shared/app-error";
import { roles, type Role } from "../modules/users/user.model";

type AccessTokenPayload = jwt.JwtPayload & {
  sub: string;
  email: string;
  role: Role;
};

const isRole = (role: unknown): role is Role => {
  return typeof role === "string" && roles.includes(role as Role);
};

export const authenticate: RequestHandler = (req, _res, next) => {
  const authorizationHeader = req.header("authorization");

  if (!authorizationHeader?.startsWith("Bearer ")) {
    throw new AppError(401, "UNAUTHENTICATED", "Missing bearer token");
  }

  const token = authorizationHeader.slice("Bearer ".length);

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as AccessTokenPayload;

    if (!payload.sub || !payload.email || !isRole(payload.role)) {
      throw new AppError(401, "UNAUTHENTICATED", "Invalid token payload");
    }

    req.user = {
      id: payload.sub,
      email: payload.email,
      role: payload.role
    };

    next();
  } catch (error) {
    if (error instanceof AppError) {
      throw error;
    }

    throw new AppError(401, "UNAUTHENTICATED", "Invalid or expired token");
  }
};
