import type { RequestHandler } from "express";
import type { z, ZodTypeAny } from "zod";

type RequestSchemas = {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
  query?: ZodTypeAny;
};

export const validate =
  (schemas: RequestSchemas): RequestHandler =>
  (req, _res, next) => {
    if (schemas.body) {
      req.body = schemas.body.parse(req.body) as z.infer<typeof schemas.body>;
    }

    if (schemas.params) {
      req.params = schemas.params.parse(req.params) as z.infer<typeof schemas.params>;
    }

    if (schemas.query) {
      req.query = schemas.query.parse(req.query) as z.infer<typeof schemas.query>;
    }

    next();
  };
