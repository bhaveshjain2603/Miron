import type { ErrorRequestHandler } from "express";
import { logger } from "../utils/logger";

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  logger.error({ error }, "Unhandled API error");

  if (res.headersSent) {
    return;
  }

  const status = typeof error?.status === "number" ? error.status : 500;
  res.status(status).json({
    error: status === 500 ? "Internal server error" : error?.message ?? "Request failed",
  });
};