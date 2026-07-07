import { IAuthUseCase } from "./IAuthUseCase";
import { IUser } from "../../domain/entities/User";
import { IAuthEngine } from "../../engine/authEngine/IAuthEngine";
import { ITaskEngine } from "../../engine/taskEngine/ITaskEngine";
import { IPasswordEngine } from "../../engine/passwordEngine/IPasswordEngine";
import { ITokenEngine } from "../../engine/tokenEngine/ITokenEngine";
import { IRegisterDto } from "../../domain/dtos/auth/RegisterDto";
import { ILoginDto } from "../../domain/dtos/auth/LoginDto";
import { IUserTokenDto } from "../../domain/dtos/user/UserTokenDto";
import { ApiError } from "../../domain/errors/ApiError";
import { ErrorCodes } from "../../domain/enums/ErrorCodes";
import { RegisterSchema } from "../../infrastructure/validation/auth/RegisterSchema";
import { LoginSchema } from "../../infrastructure/validation/auth/LoginSchema";
import { ChangePasswordSchema } from "../../infrastructure/validation/auth/ChangePasswordSchema";
import { UpdateProfileSchema } from "../../infrastructure/validation/auth/UpdateProfileSchema";
import { RegisterVariablesDto, LoginVariablesDto, ChangePasswordVariablesDto, UpdateProfileVariablesDto } from "../../domain/dtos/auth/AuthVariablesDto";
import { IChangePasswordDto } from "../../domain/dtos/auth/ChangePasswordDto";
import { IUpdateProfileDto } from "../../domain/dtos/auth/UpdateProfileDto";

interface ITokenPayload {
  _id: string;
  email?: string;
}

export class AuthUseCase implements IAuthUseCase {
  constructor(
    private authEngine: IAuthEngine,
    private passwordEngine: IPasswordEngine,
    private tokenEngine: ITokenEngine,
    private taskEngine: ITaskEngine
  ) {}

  async register(params: RegisterVariablesDto): Promise<IUserTokenDto> {
    const { error, value } = RegisterSchema.validate(params, { abortEarly: false });
    if (error) {
      throw new ApiError(400, "Validation Error", ErrorCodes.VALIDATION_ERROR, error.details.map(d => d.message));
    }

    const data = value as IRegisterDto;
    await this.authEngine.verifyNoDuplicateEmail(data.email);
    const passwordHash = await this.passwordEngine.hash(data.password!);

    const newUser = await this.authEngine.createUserWithHash({
      ...data,
      passwordHash,
    });

    const accessToken = this.tokenEngine.signAccess({
      _id: newUser._id?.toString(),
      email: newUser.email,
    });
    const refreshToken = this.tokenEngine.signRefresh({
      _id: newUser._id?.toString(),
    });

    await this.authEngine.saveRefreshToken(newUser._id?.toString() as string, refreshToken);

    const { refreshToken: _rt, ...cleanUser } = newUser as unknown as Record<string, unknown>;

    return { user: cleanUser as unknown as Omit<IUser, "password">, accessToken, refreshToken };
  }

  async login(params: LoginVariablesDto): Promise<IUserTokenDto> {
    const { error, value } = LoginSchema.validate(params, { abortEarly: false });
    if (error) {
      throw new ApiError(400, "Validation Error", ErrorCodes.VALIDATION_ERROR, error.details.map(d => d.message));
    }

    const data = value as ILoginDto;
    const user = await this.authEngine.getUserForLogin(data.email);

    const isPasswordValid = await this.passwordEngine.compare(data.password!, user.password!);
    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid email or password", ErrorCodes.UNAUTHORIZED);
    }

    const { password: _p, refreshToken: _rt, __v, ...userWithoutPassword } = user as unknown as Record<string, unknown>;

    const accessToken = this.tokenEngine.signAccess({
      _id: user._id?.toString(),
      email: user.email,
    });
    const refreshToken = this.tokenEngine.signRefresh({ _id: user._id?.toString() });

    await this.authEngine.saveRefreshToken(user._id?.toString() as string, refreshToken);

    return { user: userWithoutPassword as unknown as Omit<IUser, "password">, accessToken, refreshToken };
  }

  async refresh(refreshToken: string): Promise<IUserTokenDto> {
    if (!refreshToken) {
      throw new ApiError(401, "Refresh token is missing", ErrorCodes.UNAUTHORIZED);
    }

    let payload: ITokenPayload;
    try {
      payload = this.tokenEngine.verifyRefresh(refreshToken) as ITokenPayload;
    } catch (error) {
      throw new ApiError(401, "Refresh token is invalid or expired", ErrorCodes.UNAUTHORIZED);
    }

    const userId = payload._id;
    const user = await this.authEngine.getUserById(userId);
    if (!user || user.refreshToken !== refreshToken) {
      throw new ApiError(401, "Invalid refresh token", ErrorCodes.UNAUTHORIZED);
    }

    const accessToken = this.tokenEngine.signAccess({
      _id: user._id?.toString(),
      email: user.email,
    });
    
    const newRefreshToken = this.tokenEngine.signRefresh({
      _id: user._id?.toString(),
    });

    await this.authEngine.saveRefreshToken(userId, newRefreshToken);
    
    const { password: _p, refreshToken: _rt, ...userWithoutPassword } = user as unknown as Record<string, unknown>;

    return { user: userWithoutPassword as unknown as Omit<IUser, "password">, accessToken, refreshToken: newRefreshToken };
  }

  async logout(refreshToken: string): Promise<void> {
    try {
      const payload = this.tokenEngine.verifyRefresh(refreshToken) as ITokenPayload;
      await this.authEngine.saveRefreshToken(payload._id, null);
    } catch (error) {
    }
  }

  async changePassword(params: ChangePasswordVariablesDto, userId: string): Promise<void> {
    const { error, value } = ChangePasswordSchema.validate(params, { abortEarly: false });
    if (error) {
      throw new ApiError(400, "Validation Error", ErrorCodes.VALIDATION_ERROR, error.details.map(d => d.message));
    }

    const data = value as IChangePasswordDto;
    const user = await this.authEngine.getUserById(userId);
    if (!user || !user.password) {
      throw new ApiError(404, "User not found", ErrorCodes.NOT_FOUND);
    }

    const isPasswordValid = await this.passwordEngine.compare(data.currentPassword!, user.password);
    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid current password", ErrorCodes.UNAUTHORIZED);
    }

    const newPasswordHash = await this.passwordEngine.hash(data.newPassword!);
    await this.authEngine.updatePasswordHash(userId, newPasswordHash);
  }

  async updateProfile(params: UpdateProfileVariablesDto, userId: string): Promise<Omit<IUser, "password" | "refreshToken">> {
    const { error, value } = UpdateProfileSchema.validate(params, { abortEarly: false, stripUnknown: true });
    if (error) {
      throw new ApiError(400, "Validation Error", ErrorCodes.VALIDATION_ERROR, error.details.map(detail => detail.message));
    }

    const data = value as IUpdateProfileDto;
    return this.authEngine.updateProfile(userId, data.name);
  }

  async deleteAccount(userId: string): Promise<void> {
    await this.taskEngine.deleteTasksByUserId(userId);
    await this.authEngine.deleteUser(userId);
  }
}
