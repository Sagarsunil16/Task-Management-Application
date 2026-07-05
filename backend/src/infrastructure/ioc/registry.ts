import { createContainer, InjectionMode, asClass } from "awilix";

// Engines
import { PasswordEngine } from "../../engine/passwordEngine/PasswordEngine";
import { TokenEngine } from "../../engine/tokenEngine/TokenEngine";
import { AuthEngine } from "../../engine/authEngine/AuthEngine";

// Repositories
import { UserRepository } from "../../repositories/userRepository/UserRepository";

// UseCases
import { AuthUseCase } from "../../useCases/authUseCase/AuthUseCase";

// Controllers
import { AuthController } from "../../controllers/AuthController";

// Middleware
import { AuthMiddleware } from "../middleware/Auth/AuthMiddleware";

const container = createContainer({
  injectionMode: InjectionMode.CLASSIC,
});

export const setupRegistry = () => {
  container.register({
    // --- Primitive Engines (no dependencies) ---
    passwordEngine: asClass(PasswordEngine).singleton(),
    tokenEngine: asClass(TokenEngine).singleton(),

    // --- Repositories (depend on Mongoose models internally) ---
    userRepository: asClass(UserRepository).singleton(),

    // --- Domain Engines (depend ONLY on repositories) ---
    // AuthEngine(userRepository)
    authEngine: asClass(AuthEngine).singleton(),

    // --- Use Cases (orchestrate multiple engines) ---
    // AuthUseCase(authEngine, passwordEngine, tokenEngine)
    authUseCase: asClass(AuthUseCase).singleton(),

    // --- Controllers (depend on use cases) ---
    authController: asClass(AuthController).singleton(),

    // --- Middleware (depends on engines) ---
    authMiddleware: asClass(AuthMiddleware).singleton(),
  });
};

export default container;
