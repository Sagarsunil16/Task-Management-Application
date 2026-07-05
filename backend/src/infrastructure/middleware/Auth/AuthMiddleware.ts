import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { IAuthMiddleware } from "./IAuthMiddleware";
import { ITokenEngine } from "../../../engine/tokenEngine/ITokenEngine";
import { ApiError } from "../../../domain/errors/ApiError";
import { ErrorCodes } from "../../../domain/enums/ErrorCodes";
import { IUser } from "../../../domain/entities/User";

export class AuthMiddleware implements IAuthMiddleware {
  constructor(private tokenEngine: ITokenEngine) {}

  async verify(): Promise<(req: Request, res: Response, next: NextFunction) => Promise<void>> {
    return async (req: Request, res: Response, next: NextFunction) => {
      try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
          throw new ApiError(
            401,
            "No token provided or invalid format",
            ErrorCodes.UNAUTHORIZED
          );
        }

        const token = authHeader.split(" ")[1];
        const decoded = this.tokenEngine.verifyAccess(token) as IUser;

        req.user = decoded;
        next();
      } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
          next(new ApiError(401, "Token has expired", ErrorCodes.UNAUTHORIZED));
        } else if (error instanceof jwt.JsonWebTokenError) {
          next(new ApiError(401, "Invalid token", ErrorCodes.UNAUTHORIZED));
        } else {
          next(error);
        }
      }
    };
  }
}
