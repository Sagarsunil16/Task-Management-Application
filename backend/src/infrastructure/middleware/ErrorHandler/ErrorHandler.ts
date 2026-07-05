import { Request, Response, NextFunction } from "express";
import { ApiError } from "../../../domain/errors/ApiError";
import logger from "../../logging/winstonLogger";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error("DEBUG ERROR HANDLER:", err);
  
  if (err instanceof ApiError) {
    logger.error(`[API_ERROR] ${err.message}`, {
      statusCode: err.statusCode,
      errorCode: err.errorCode,
      details: err.details,
      path: req.path,
    });

    return res.status(err.statusCode).json({
      status: false,
      errorMessage: err.message,
      errorCode: err.errorCode,
      details: err.details,
    });
  }

  logger.error(`[UNHANDLED_ERROR] ${err.message}`, {
    stack: err.stack,
    path: req.path,
  });

  return res.status(500).json({
    status: false,
    errorMessage: err instanceof Error ? err.message : String(err),
    errorCode: "INTERNAL_SERVER_ERROR",
  });
};
