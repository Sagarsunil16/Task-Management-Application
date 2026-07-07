import { Request, Response, NextFunction } from "express";
import { IAuthUseCase } from "../useCases/authUseCase/IAuthUseCase";
import { ApiError } from "../domain/errors/ApiError";
import { ErrorCodes } from "../domain/enums/ErrorCodes";
import { IAuthMiddleware } from "../infrastructure/middleware/Auth/IAuthMiddleware";

export class AuthController {
  constructor(
    private authMiddleware: IAuthMiddleware,
    private authUseCase: IAuthUseCase
  ) {}

  private getRefreshCookieOptions(req: Request) {
    const forwardedProto = req.headers["x-forwarded-proto"];
    const requestProtocol = Array.isArray(forwardedProto)
      ? forwardedProto[0]
      : forwardedProto || req.protocol;
    const frontendUrl = process.env.FRONTEND_URL || process.env.CORS_ORIGIN || "";
    let frontendHost = "";

    if (frontendUrl) {
      try {
        frontendHost = new URL(frontendUrl).host;
      } catch {
        frontendHost = "";
      }
    }

    const requestHost = req.get("host") || "";
    const isCrossSite = Boolean(frontendHost && requestHost && frontendHost !== requestHost);
    const isHttps = requestProtocol === "https" || req.secure;
    const shouldUseCrossSiteCookie = isCrossSite && isHttps;

    return {
      httpOnly: true,
      secure: shouldUseCrossSiteCookie,
      sameSite: shouldUseCrossSiteCookie ? "none" as const : "lax" as const,
    };
  }

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { user, accessToken, refreshToken } = await this.authUseCase.register(req.body);

      res.cookie("refreshToken", refreshToken, {
        ...this.getRefreshCookieOptions(req),
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(201).json({
        status: true,
        message: "User registered successfully",
        data: { user, accessToken },
      });
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { user, accessToken, refreshToken } = await this.authUseCase.login(req.body);

      res.cookie("refreshToken", refreshToken, {
        ...this.getRefreshCookieOptions(req),
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(200).json({
        status: true,
        message: "Login successful",
        data: { user, accessToken },
      });
    } catch (err) {
      next(err);
    }
  };

  refresh = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const refreshToken = req.cookies.refreshToken;
      if (!refreshToken) {
        throw new ApiError(401, "Refresh token not found in cookies", ErrorCodes.UNAUTHORIZED);
      }

      const { user, accessToken, refreshToken: newRefreshToken } = await this.authUseCase.refresh(refreshToken);

      res.cookie("refreshToken", newRefreshToken, {
        ...this.getRefreshCookieOptions(req),
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      });

      res.status(200).json({
        status: true,
        message: "Token refreshed successfully",
        data: { user, accessToken },
      });
    } catch (err) {
      next(err);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const refreshToken = req.cookies?.refreshToken;
      if (refreshToken) {
        await this.authUseCase.logout(refreshToken);
      }

      res.clearCookie("refreshToken", {
        ...this.getRefreshCookieOptions(req),
      });

      res.status(200).json({
        status: true,
        message: "Logged out successfully",
        data: null,
      });
    } catch (err) {
      next(err);
    }
  };

  changePassword = async (req: Request, res: Response, next: NextFunction) => {
    (await this.authMiddleware.verify())(req, res, async (authError?: unknown) => {
      if (authError) return next(authError);
      try {
        await this.authUseCase.changePassword(req.body, String(req.user!._id));
        res.status(200).json({ status: true, message: "Password changed successfully", data: null });
      } catch (error) {
        next(error);
      }
    });
  };

  updateProfile = async (req: Request, res: Response, next: NextFunction) => {
    (await this.authMiddleware.verify())(req, res, async (authError?: unknown) => {
      if (authError) return next(authError);
      try {
        const user = await this.authUseCase.updateProfile(req.body, String(req.user!._id));
        res.status(200).json({ status: true, message: "Profile updated successfully", data: { user } });
      } catch (error) {
        next(error);
      }
    });
  };

  deleteAccount = async (req: Request, res: Response, next: NextFunction) => {
    (await this.authMiddleware.verify())(req, res, async (authError?: unknown) => {
      if (authError) return next(authError);
      try {
        await this.authUseCase.deleteAccount(String(req.user!._id));
        res.clearCookie("refreshToken", this.getRefreshCookieOptions(req));
        res.status(200).json({ status: true, message: "Account deleted successfully", data: null });
      } catch (error) {
        next(error);
      }
    });
  };
}
