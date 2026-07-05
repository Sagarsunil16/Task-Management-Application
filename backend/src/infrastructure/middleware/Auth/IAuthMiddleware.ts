import { Request, Response, NextFunction } from "express";

export interface IAuthMiddleware {
  verify(): Promise<(req: Request, res: Response, next: NextFunction) => Promise<void>>;
}
