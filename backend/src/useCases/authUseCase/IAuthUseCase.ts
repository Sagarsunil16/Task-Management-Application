import { IRegisterDto } from "../../domain/dtos/auth/RegisterDto";
import { ILoginDto } from "../../domain/dtos/auth/LoginDto";
import { IUserTokenDto } from "../../domain/dtos/user/UserTokenDto";
import { IUser } from "../../domain/entities/User";
import { RegisterVariablesDto, LoginVariablesDto, ChangePasswordVariablesDto, UpdateProfileVariablesDto } from "../../domain/dtos/auth/AuthVariablesDto";

export interface IAuthUseCase {
  register(params: RegisterVariablesDto): Promise<IUserTokenDto>;
  login(params: LoginVariablesDto): Promise<IUserTokenDto>;
  refresh(refreshToken: string): Promise<IUserTokenDto>;
  logout(refreshToken: string): Promise<void>;
  changePassword(params: ChangePasswordVariablesDto, userId: string): Promise<void>;
  updateProfile(params: UpdateProfileVariablesDto, userId: string): Promise<Omit<IUser, "password" | "refreshToken">>;
  deleteAccount(userId: string): Promise<void>;
}
