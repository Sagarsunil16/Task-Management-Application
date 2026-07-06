import { axiosInstance } from "@/infrastructure/core/axios/instance";
import type LoginRequestDto from "./dtos/LoginRequestDto";
import type LoginResponseDto from "./dtos/LoginResponseDto";
import type RegisterRequestDto from "./dtos/RegisterRequestDto";
import type RegisterResponseDto from "./dtos/RegisterResponseDto";
import type { AxiosError } from "axios";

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
      const response = await axiosInstance.post("/auth/register", data);
      return response.data.data;
    } catch (error) {
      const axiosError = error as AxiosError;
      throw axiosError;
    }
  }

  async logout(): Promise<void> {
    await axiosInstance.post("/auth/logout");
  }
}

export default new AuthRepository();
