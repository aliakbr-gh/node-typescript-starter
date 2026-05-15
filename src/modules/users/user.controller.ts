import type { RequestHandler } from "express";
import { AppError } from "../../shared/app-error";
import { userService } from "./user.service";

export const listUsers: RequestHandler = (req, res) => {
  const { limit, offset } = req.query as unknown as { limit: number; offset: number };

  res.status(200).json({
    data: userService.listUsers(limit, offset)
  });
};

export const getUserById: RequestHandler = (req, res) => {
  if (req.user?.role !== "admin" && req.user?.id !== req.params.id) {
    throw new AppError(403, "FORBIDDEN", "You cannot access this user");
  }

  res.status(200).json({
    data: userService.getUserById(req.params.id)
  });
};
