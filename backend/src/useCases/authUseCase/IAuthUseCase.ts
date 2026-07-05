import { IRegisterDto } from "../../domain/dtos/auth/RegisterDto";
import { ILoginDto } from "../../domain/dtos/auth/LoginDto";
import { IUserTokenDto } from "../../domain/dtos/user/UserTokenDto";
import { RegisterVariablesDto, LoginVariablesDto } from "../../domain/dtos/auth/AuthVariablesDto";

export interface IAuthUseCase {
  register(params: RegisterVariablesDto): Promise<IUserTokenDto>;
  login(params: LoginVariablesDto): Promise<IUserTokenDto>;
  refresh(refreshToken: string): Promise<IUserTokenDto>;
  logout(refreshToken: string): Promise<void>;
}
