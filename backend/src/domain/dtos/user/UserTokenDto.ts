import { IUser } from "../../entities/User";

export interface IUserTokenDto {
  user: Omit<IUser, "password">;
  accessToken: string;
  refreshToken: string;
}
