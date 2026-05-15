import type { RequestHandler } from "express";
import { authService } from "./auth.service";

export const register: RequestHandler = async (req, res) => {
  const result = await authService.register(req.body.email, req.body.password);

  res.status(201).json({
    data: result
  });
};

export const login: RequestHandler = async (req, res) => {
  const result = await authService.login(req.body.email, req.body.password);

  res.status(200).json({
    data: result
  });
};

export const me: RequestHandler = (req, res) => {
  const user = authService.getCurrentUser(req.user!.id);

  res.status(200).json({
    data: user
  });
};
