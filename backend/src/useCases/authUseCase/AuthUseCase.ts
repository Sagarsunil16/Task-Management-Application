import { IAuthUseCase } from "./IAuthUseCase";
import { IAuthEngine } from "../../engine/authEngine/IAuthEngine";
import { IPasswordEngine } from "../../engine/passwordEngine/IPasswordEngine";
import { ITokenEngine } from "../../engine/tokenEngine/ITokenEngine";
import { IRegisterDto } from "../../domain/dtos/auth/RegisterDto";
import { ILoginDto } from "../../domain/dtos/auth/LoginDto";
import { IUserTokenDto } from "../../domain/dtos/user/UserTokenDto";
import { ApiError } from "../../domain/errors/ApiError";
import { ErrorCodes } from "../../domain/enums/ErrorCodes";

export class AuthUseCase implements IAuthUseCase {
  constructor(
    private authEngine: IAuthEngine,
    private passwordEngine: IPasswordEngine,
    private tokenEngine: ITokenEngine
  ) {}

  async register(data: IRegisterDto): Promise<IUserTokenDto> {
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

    return { user: newUser, accessToken, refreshToken };
  }

  async login(data: ILoginDto): Promise<IUserTokenDto> {
    const user = await this.authEngine.getUserForLogin(data.email);

    const isPasswordValid = await this.passwordEngine.compare(data.password!, user.password!);
    if (!isPasswordValid) {
      throw new ApiError(401, "Invalid email or password", ErrorCodes.UNAUTHORIZED);
    }

    // Strip password AND refreshToken from response payload
    const { password: _p, refreshToken: _rt, ...userWithoutPassword } = user;

    const accessToken = this.tokenEngine.signAccess({
      _id: user._id?.toString(),
      email: user.email,
    });
    const refreshToken = this.tokenEngine.signRefresh({
      _id: user._id?.toString(),
    });

    await this.authEngine.saveRefreshToken(user._id?.toString() as string, refreshToken);

    return { user: userWithoutPassword, accessToken, refreshToken };
  }

  async refresh(refreshToken: string): Promise<IUserTokenDto> {
    if (!refreshToken) {
      throw new ApiError(401, "Refresh token is missing", ErrorCodes.UNAUTHORIZED);
    }

    let payload: any;
    try {
      payload = this.tokenEngine.verifyRefresh(refreshToken);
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
    
    // Rotate refresh token
    const newRefreshToken = this.tokenEngine.signRefresh({
      _id: user._id?.toString(),
    });

    await this.authEngine.saveRefreshToken(userId, newRefreshToken);
    
    const { password: _p, refreshToken: _rt, ...userWithoutPassword } = user;

    return { user: userWithoutPassword, accessToken, refreshToken: newRefreshToken };
  }

  async logout(refreshToken: string): Promise<void> {
    try {
      const payload: any = this.tokenEngine.verifyRefresh(refreshToken);
      await this.authEngine.saveRefreshToken(payload._id, null);
    } catch (error) {
      // If token is invalid/expired, we don't care, we just want to log out.
      // But we can't find the user ID. So we just ignore.
    }
  }
}
