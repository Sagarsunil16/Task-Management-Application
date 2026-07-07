import { IAuthEngine } from "./IAuthEngine";
import { IUserRepository } from "../../repositories/userRepository/IUserRepository";
import { IRegisterDto } from "../../domain/dtos/auth/RegisterDto";
import { IUser } from "../../domain/entities/User";
import { ApiError } from "../../domain/errors/ApiError";
import { ErrorCodes } from "../../domain/enums/ErrorCodes";

export class AuthEngine implements IAuthEngine {
  constructor(private userRepository: IUserRepository) {}

  async verifyNoDuplicateEmail(email: string): Promise<void> {
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new ApiError(409, "User already exists with this email", ErrorCodes.CONFLICT);
    }
  }

  async createUserWithHash(data: IRegisterDto & { passwordHash: string }): Promise<Omit<IUser, "password">> {
    const newUser = await this.userRepository.create({
      name: data.name,
      email: data.email,
      password: data.passwordHash,
    });

    const { password: _p, ...userWithoutPassword } = newUser;
    return userWithoutPassword;
  }

  async getUserByEmail(email: string): Promise<IUser | null> {
    return this.userRepository.findByEmail(email);
  }

  async getUserById(id: string): Promise<IUser | null> {
    return this.userRepository.findById(id);
  }

  async saveRefreshToken(userId: string, refreshToken: string | null): Promise<void> {
    await this.userRepository.updateRefreshToken(userId, refreshToken);
  }

  async getUserForLogin(email: string): Promise<IUser> {
    const user = await this.userRepository.findByEmail(email);
    if (!user || !user.password) {
      throw new ApiError(401, "Invalid email or password", ErrorCodes.UNAUTHORIZED);
    }
    return user;
  }

  async updatePasswordHash(userId: string, passwordHash: string): Promise<void> {
    await this.userRepository.updatePassword(userId, passwordHash);
  }

  async updateProfile(userId: string, name: string): Promise<Omit<IUser, "password" | "refreshToken">> {
    const updatedUser = await this.userRepository.updateProfile(userId, name);
    if (!updatedUser) {
      throw new ApiError(404, "User not found", ErrorCodes.NOT_FOUND);
    }
    const { password: _password, refreshToken: _refreshToken, ...safeUser } = updatedUser;
    return safeUser;
  }

  async deleteUser(userId: string): Promise<boolean> {
    return this.userRepository.deleteUser(userId);
  }
}
