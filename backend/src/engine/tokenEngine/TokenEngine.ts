import jwt from "jsonwebtoken";
import { ITokenEngine } from "./ITokenEngine";
import { ApiError } from "../../domain/errors/ApiError";
import { ErrorCodes } from "../../domain/enums/ErrorCodes";

export class TokenEngine implements ITokenEngine {
  private get accessSecret(): string {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new ApiError(500, "JWT_SECRET is not configured", ErrorCodes.INTERNAL_SERVER_ERROR);
    }
    return secret;
  }

  private get refreshSecret(): string {
    const secret = process.env.JWT_REFRESH_SECRET;
    if (!secret) {
      throw new ApiError(500, "JWT_REFRESH_SECRET is not configured", ErrorCodes.INTERNAL_SERVER_ERROR);
    }
    return secret;
  }

  signAccess(payload: object): string {
    return jwt.sign(payload, this.accessSecret, { expiresIn: "15m" }); // Access token lives 15 mins
  }

  signRefresh(payload: object): string {
    return jwt.sign(payload, this.refreshSecret, { expiresIn: "7d" }); // Refresh token lives 7 days
  }

  verifyAccess(token: string): object {
    return jwt.verify(token, this.accessSecret) as object;
  }

  verifyRefresh(token: string): object {
    return jwt.verify(token, this.refreshSecret) as object;
  }
}
