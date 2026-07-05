import type { IUser } from "@/domain/auth/entities/IAuthState";

export default interface LoginResponseDto {
  user: IUser;
  accessToken: string;
  refreshToken: string;
}
