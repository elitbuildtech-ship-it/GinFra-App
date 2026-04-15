import type { NextFunction, Request, Response } from "express";
import { validationResult } from "express-validator";
import { ApiError } from "../utils/ApiError";

export function validate(req: Request, _res: Response, next: NextFunction) {
  const result = validationResult(req);

  if (!result.isEmpty()) {
    return next(new ApiError(422, "Validation failed", result.array()));
  }

  next();
}
