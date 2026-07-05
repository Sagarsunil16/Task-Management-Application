import type { IUser } from "@/domain/auth/entities/IAuthState";

export default interface RegisterResponseDto {
  user: IUser;
  accessToken: string;
  refreshToken: string;
}
