import { IRegisterDto } from "../../domain/dtos/auth/RegisterDto";
import { ILoginDto } from "../../domain/dtos/auth/LoginDto";
import { IUserTokenDto } from "../../domain/dtos/user/UserTokenDto";

export interface IAuthUseCase {
  register(data: IRegisterDto): Promise<IUserTokenDto>;
  login(data: ILoginDto): Promise<IUserTokenDto>;
  refresh(refreshToken: string): Promise<IUserTokenDto>;
  logout(refreshToken: string): Promise<void>;
}
