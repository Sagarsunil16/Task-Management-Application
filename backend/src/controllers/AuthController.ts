import { Request, Response, NextFunction } from "express";
import { IAuthUseCase } from "../useCases/authUseCase/IAuthUseCase";
import { RegisterSchema } from "../infrastructure/validation/auth/RegisterSchema";
import { LoginSchema } from "../infrastructure/validation/auth/LoginSchema";
import { ApiError } from "../domain/errors/ApiError";
import { ErrorCodes } from "../domain/enums/ErrorCodes";

export class AuthController {
  constructor(private authUseCase: IAuthUseCase) {}

  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { error, value } = RegisterSchema.validate(req.body, { abortEarly: false });
      if (error) {
        throw new ApiError(
          400,
          "Validation Error",
          ErrorCodes.VALIDATION_ERROR,
          error.details.map((d) => d.message)
        );
      }

      const { user, accessToken, refreshToken } = await this.authUseCase.register(value);

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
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
      const { error, value } = LoginSchema.validate(req.body, { abortEarly: false });
      if (error) {
        throw new ApiError(
          400,
          "Validation Error",
          ErrorCodes.VALIDATION_ERROR,
          error.details.map((d) => d.message)
        );
      }

      const { user, accessToken, refreshToken } = await this.authUseCase.login(value);

      res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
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
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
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
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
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
}
