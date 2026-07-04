import { Request, Response, NextFunction } from "express";
import logger from "../../logging/winstonLogger";

export const incomingLogger = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  logger.info(`Incoming Request: ${req.method} ${req.url}`, {
    ip: req.ip,
    userAgent: req.get("User-Agent"),
  });
  next();
};
