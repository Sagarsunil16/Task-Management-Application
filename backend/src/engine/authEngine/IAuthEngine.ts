import { IUser } from "../../domain/entities/User";
import { IRegisterDto } from "../../domain/dtos/auth/RegisterDto";

export interface IAuthEngine {
  verifyNoDuplicateEmail(email: string): Promise<void>;
  createUserWithHash(data: IRegisterDto & { passwordHash: string }): Promise<Omit<IUser, "password">>;
  getUserByEmail(email: string): Promise<IUser | null>;
  getUserById(id: string): Promise<IUser | null>;
  saveRefreshToken(userId: string, refreshToken: string | null): Promise<void>;
  getUserForLogin(email: string): Promise<IUser>;
  updatePasswordHash(userId: string, passwordHash: string): Promise<void>;
  updateProfile(userId: string, name: string): Promise<Omit<IUser, "password" | "refreshToken">>;
  deleteUser(userId: string): Promise<boolean>;
}
