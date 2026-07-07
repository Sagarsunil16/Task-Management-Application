import { axiosInstance } from "@/infrastructure/core/axios/instance";
import type LoginRequestDto from "./dtos/LoginRequestDto";
import type LoginResponseDto from "./dtos/LoginResponseDto";
import type RegisterRequestDto from "./dtos/RegisterRequestDto";
import type RegisterResponseDto from "./dtos/RegisterResponseDto";
import type ChangePasswordRequestDto from "./dtos/ChangePasswordRequestDto";
import type { AxiosError } from "axios";
import type { IUser } from "@/domain/auth/entities/IAuthState";

class AuthRepository {
  async login(data: LoginRequestDto): Promise<LoginResponseDto> {
    try {
      const response = await axiosInstance.post("/auth/login", data);
      return response.data.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw axiosError;
    }
  }

  async register(data: RegisterRequestDto): Promise<RegisterResponseDto> {
    try {
      const response = await axiosInstance.post("/auth/register", {
        name: data.name,
        email: data.email,
        password: data.password,
      });
      return response.data.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw axiosError;
    }
  }

  async logout(): Promise<void> {
    await axiosInstance.post("/auth/logout");
  }

  async changePassword(data: ChangePasswordRequestDto): Promise<void> {
    try {
      await axiosInstance.post("/auth/change-password", data);
    } catch (error) {
      const axiosError = error as AxiosError;
      throw axiosError;
    }
  }

  async updateProfile(name: string): Promise<IUser> {
    try {
      const response = await axiosInstance.put("/auth/profile", { name });
      return response.data.data.user;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw axiosError;
    }
  }

  async deleteAccount(): Promise<void> {
    try {
      await axiosInstance.delete("/auth/profile");
    } catch (error) {
      const axiosError = error as AxiosError;
      throw axiosError;
    }
  }
}

export default new AuthRepository();
