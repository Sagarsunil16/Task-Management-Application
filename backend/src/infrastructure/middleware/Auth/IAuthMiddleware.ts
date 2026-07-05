import { Request, Response, NextFunction } from "express";

export interface IAuthMiddleware {
  verifyToken(req: Request, res: Response, next: NextFunction): Promise<void>;
}
