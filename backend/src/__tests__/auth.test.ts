import { AuthUseCase } from "../useCases/authUseCase/AuthUseCase";
import { ApiError } from "../domain/errors/ApiError";
import { ErrorCodes } from "../domain/enums/ErrorCodes";
import { IAuthEngine } from "../engine/authEngine/IAuthEngine";
import { IPasswordEngine } from "../engine/passwordEngine/IPasswordEngine";
import { ITokenEngine } from "../engine/tokenEngine/ITokenEngine";
import { describe, it, expect, beforeEach, jest } from "@jest/globals";

describe("AuthUseCase", () => {
  let authUseCase: AuthUseCase;
  let authEngineMock: jest.Mocked<IAuthEngine>;
  let passwordEngineMock: jest.Mocked<IPasswordEngine>;
  let tokenEngineMock: jest.Mocked<ITokenEngine>;

  beforeEach(() => {
    authEngineMock = {
      verifyNoDuplicateEmail: jest.fn(),
      createUserWithHash: jest.fn(),
      getUserByEmail: jest.fn(),
      getUserById: jest.fn(),
      saveRefreshToken: jest.fn(),
      getUserForLogin: jest.fn(),
    } as unknown as jest.Mocked<IAuthEngine>;

    passwordEngineMock = {
      hash: jest.fn(),
      compare: jest.fn(),
    };

    tokenEngineMock = {
      signAccess: jest.fn(),
      signRefresh: jest.fn(),
      verifyAccess: jest.fn(),
      verifyRefresh: jest.fn(),
    };

    authUseCase = new AuthUseCase(authEngineMock, passwordEngineMock, tokenEngineMock);
  });

  describe("register", () => {
    it("should successfully register a user", async () => {
      authEngineMock.verifyNoDuplicateEmail.mockResolvedValue();
      passwordEngineMock.hash.mockResolvedValue("hashedpassword");
      authEngineMock.createUserWithHash.mockResolvedValue({ _id: "1", email: "test@test.com", name: "Test" });
      tokenEngineMock.signAccess.mockReturnValue("access_token");
      tokenEngineMock.signRefresh.mockReturnValue("refresh_token");

      const result = await authUseCase.register({ name: "Test", email: "test@test.com", password: "password" });

      expect(result).toHaveProperty("accessToken", "access_token");
      expect(result).toHaveProperty("refreshToken", "refresh_token");
      expect(authEngineMock.createUserWithHash).toHaveBeenCalledWith({ name: "Test", email: "test@test.com", password: "password", passwordHash: "hashedpassword" });
    });
  });

  describe("login", () => {
    it("should login successfully", async () => {
      authEngineMock.getUserForLogin.mockResolvedValue({ _id: "1", email: "test@test.com", password: "hashedpassword", name: "Test" } as any);
      passwordEngineMock.compare.mockResolvedValue(true);
      tokenEngineMock.signAccess.mockReturnValue("access_token");
      tokenEngineMock.signRefresh.mockReturnValue("refresh_token");

      const result = await authUseCase.login({ email: "test@test.com", password: "password" });

      expect(result.accessToken).toBe("access_token");
      expect(result.refreshToken).toBe("refresh_token");
    });
  });
});
