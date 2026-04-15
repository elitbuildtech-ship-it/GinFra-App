import type { Response } from "express";

export function successResponse(res: Response, data: unknown, message = "Success", statusCode = 200, meta?: unknown) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    ...(meta ? { meta } : {}),
  });
}

export function createdResponse(res: Response, data: unknown, message = "Created") {
  return successResponse(res, data, message, 201);
}
