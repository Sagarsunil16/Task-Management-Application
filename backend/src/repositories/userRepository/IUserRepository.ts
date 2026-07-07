import { IUser } from "../../domain/entities/User";

export interface IUserRepository {
  findByEmail(email: string): Promise<IUser | null>;
  create(user: Omit<IUser, "_id" | "createdAt" | "updatedAt">): Promise<IUser>;
  findById(id: string): Promise<IUser | null>;
  updateRefreshToken(userId: string, refreshToken: string | null): Promise<void>;
  updatePassword(userId: string, passwordHash: string): Promise<void>;
  updateProfile(userId: string, name: string): Promise<IUser | null>;
  deleteUser(userId: string): Promise<boolean>;
}
