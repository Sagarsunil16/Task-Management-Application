import { IUserRepository } from "./IUserRepository";
import { IUser } from "../../domain/entities/User";
import { UserModel } from "../../infrastructure/models/UserModel";

export class UserRepository implements IUserRepository {
  async findByEmail(email: string): Promise<IUser | null> {
    const user = await UserModel.findOne({ email }).lean();
    return user ? (user as unknown as IUser) : null;
  }

  async create(user: Omit<IUser, "_id" | "createdAt" | "updatedAt">): Promise<IUser> {
    const newUser = new UserModel(user);
    const savedUser = await newUser.save();
    return savedUser.toObject() as unknown as IUser;
  }

  async findById(id: string): Promise<IUser | null> {
    const user = await UserModel.findById(id).lean();
    return user ? (user as unknown as IUser) : null;
  }

  async updateRefreshToken(userId: string, refreshToken: string | null): Promise<void> {
    await UserModel.findByIdAndUpdate(userId, { refreshToken });
  }

  async updatePassword(userId: string, passwordHash: string): Promise<void> {
    await UserModel.findByIdAndUpdate(userId, { password: passwordHash });
  }

  async updateProfile(userId: string, name: string): Promise<IUser | null> {
    const updatedUser = await UserModel.findByIdAndUpdate(userId, { name }, { new: true }).lean();
    return updatedUser ? (updatedUser as unknown as IUser) : null;
  }

  async deleteUser(userId: string): Promise<boolean> {
    const result = await UserModel.deleteOne({ _id: userId });
    return result.deletedCount > 0;
  }
}
