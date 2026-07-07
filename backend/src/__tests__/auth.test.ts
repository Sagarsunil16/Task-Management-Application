import { AuthUseCase } from "../useCases/authUseCase/AuthUseCase";
import { ApiError } from "../domain/errors/ApiError";
import { ErrorCodes } from "../domain/enums/ErrorCodes";
import { IAuthEngine } from "../engine/authEngine/IAuthEngine";
import { IPasswordEngine } from "../engine/passwordEngine/IPasswordEngine";
import { ITokenEngine } from "../engine/tokenEngine/ITokenEngine";
import { ITaskEngine } from "../engine/taskEngine/ITaskEngine";
import { IUser } from "../domain/entities/User";
import { describe, it, expect, beforeEach, jest } from "@jest/globals";

describe("AuthUseCase", () => {
  let authUseCase: AuthUseCase;
  let authEngineMock: jest.Mocked<IAuthEngine>;
  let passwordEngineMock: jest.Mocked<IPasswordEngine>;
  let tokenEngineMock: jest.Mocked<ITokenEngine>;
  let taskEngineMock: jest.Mocked<ITaskEngine>;

  beforeEach(() => {
    authEngineMock = {
      verifyNoDuplicateEmail: jest.fn(),
      createUserWithHash: jest.fn(),
      getUserByEmail: jest.fn(),
      getUserById: jest.fn(),
      saveRefreshToken: jest.fn(),
      getUserForLogin: jest.fn(),
      updatePasswordHash: jest.fn(),
      updateProfile: jest.fn(),
      deleteUser: jest.fn(),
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

    taskEngineMock = {
      create: jest.fn(),
      findAllByUser: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      deleteTasksByUserId: jest.fn(),
      getDashboardStats: jest.fn(),
    };

    authUseCase = new AuthUseCase(authEngineMock, passwordEngineMock, tokenEngineMock, taskEngineMock);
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
      const user: IUser = { _id: "1", email: "test@test.com", password: "hashedpassword", name: "Test" };
      authEngineMock.getUserForLogin.mockResolvedValue(user);
      passwordEngineMock.compare.mockResolvedValue(true);
      tokenEngineMock.signAccess.mockReturnValue("access_token");
      tokenEngineMock.signRefresh.mockReturnValue("refresh_token");

      const result = await authUseCase.login({ email: "test@test.com", password: "password" });

      expect(result.accessToken).toBe("access_token");
      expect(result.refreshToken).toBe("refresh_token");
    });
  });

  describe("account management", () => {
    it("changes a password only after verifying the current password", async () => {
      authEngineMock.getUserById.mockResolvedValue({
        _id: "1",
        name: "Test",
        email: "test@test.com",
        password: "current_hash",
      });
      passwordEngineMock.compare.mockResolvedValue(true);
      passwordEngineMock.hash.mockResolvedValue("new_hash");

      await authUseCase.changePassword(
        { currentPassword: "current123", newPassword: "newpassword", confirmPassword: "newpassword" },
        "1"
      );

      expect(passwordEngineMock.compare).toHaveBeenCalledWith("current123", "current_hash");
      expect(authEngineMock.updatePasswordHash).toHaveBeenCalledWith("1", "new_hash");
    });

    it("validates and updates a trimmed profile name", async () => {
      authEngineMock.updateProfile.mockResolvedValue({ _id: "1", name: "Updated User", email: "test@test.com" });

      const user = await authUseCase.updateProfile({ name: "  Updated User  " }, "1");

      expect(user.name).toBe("Updated User");
      expect(authEngineMock.updateProfile).toHaveBeenCalledWith("1", "Updated User");
    });

    it("deletes owned tasks before deleting the account", async () => {
      taskEngineMock.deleteTasksByUserId.mockResolvedValue(true);
      authEngineMock.deleteUser.mockResolvedValue(true);

      await authUseCase.deleteAccount("1");

      expect(taskEngineMock.deleteTasksByUserId).toHaveBeenCalledWith("1");
      expect(authEngineMock.deleteUser).toHaveBeenCalledWith("1");
    });
  });
});
