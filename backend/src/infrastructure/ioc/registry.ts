import { createContainer, InjectionMode, asClass } from "awilix";

// Engines
import { PasswordEngine } from "../../engine/passwordEngine/PasswordEngine";
import { TokenEngine } from "../../engine/tokenEngine/TokenEngine";
import { AuthEngine } from "../../engine/authEngine/AuthEngine";

// Repositories
import { UserRepository } from "../../repositories/userRepository/UserRepository";
import { TaskRepository } from "../../repositories/taskRepository/TaskRepository";

// UseCases
import { AuthUseCase } from "../../useCases/authUseCase/AuthUseCase";
import { TaskUseCase } from "../../useCases/taskUseCase/TaskUseCase";

// Controllers
import { AuthController } from "../../controllers/AuthController";
import { TaskController } from "../../controllers/TaskController";

// Middleware
import { AuthMiddleware } from "../middleware/Auth/AuthMiddleware";

// Services and Engines for Task Module
import { TaskEngine } from "../../engine/taskEngine/TaskEngine";
import { SocketService } from "../webSocket/SocketService";
import { SocketEngine } from "../../engine/socketEngine/SocketEngine";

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
    taskRepository: asClass(TaskRepository).singleton(),

    // --- Domain Engines (depend ONLY on repositories) ---
    // AuthEngine(userRepository)
    authEngine: asClass(AuthEngine).singleton(),
    // TaskEngine(taskRepository)
    taskEngine: asClass(TaskEngine).singleton(),
    // SocketEngine(socketService) - wait, SocketService is infrastructure, let's inject it
    socketService: asClass(SocketService).singleton(),
    socketEngine: asClass(SocketEngine).singleton(),

    // --- Use Cases (orchestrate multiple engines) ---
    // AuthUseCase(authEngine, passwordEngine, tokenEngine)
    authUseCase: asClass(AuthUseCase).singleton(),
    // TaskUseCase(taskEngine, socketEngine)
    taskUseCase: asClass(TaskUseCase).singleton(),

    // --- Controllers (depend on use cases) ---
    authController: asClass(AuthController).singleton(),
    taskController: asClass(TaskController).singleton(),

    // --- Middleware (depends on engines) ---
    authMiddleware: asClass(AuthMiddleware).singleton(),
  });
};

export default container;
