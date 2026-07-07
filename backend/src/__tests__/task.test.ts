import { TaskUseCase } from "../useCases/taskUseCase/TaskUseCase";
import { ITaskEngine } from "../engine/taskEngine/ITaskEngine";
import { ISocketEngine } from "../engine/socketEngine/ISocketEngine";
import { TaskStatus } from "../domain/enums/TaskStatus";
import { TaskPriority } from "../domain/enums/TaskPriority";
import { ApiError } from "../domain/errors/ApiError";
import { IUser } from "../domain/entities/User";
import { ITask } from "../domain/entities/Task";
import { describe, it, expect, beforeEach, jest } from "@jest/globals";

describe("TaskUseCase", () => {
  let taskUseCase: TaskUseCase;
  let taskEngineMock: jest.Mocked<ITaskEngine>;
  let socketEngineMock: jest.Mocked<ISocketEngine>;

  const mockUser: IUser = {
    _id: "user1",
    email: "test@test.com",
    name: "Test",
    password: "pass",
  };

  beforeEach(() => {
    taskEngineMock = {
      create: jest.fn(),
      findAllByUser: jest.fn(),
      findById: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
      deleteTasksByUserId: jest.fn(),
      getDashboardStats: jest.fn(),
    } as unknown as jest.Mocked<ITaskEngine>;

    socketEngineMock = {
      emitTaskCreated: jest.fn(),
      emitTaskUpdated: jest.fn(),
      emitTaskDeleted: jest.fn(),
    } as unknown as jest.Mocked<ISocketEngine>;

    taskUseCase = new TaskUseCase(taskEngineMock, socketEngineMock);
  });

  describe("createTask", () => {
    it("should successfully create a task", async () => {
      const dueDate = new Date("2030-01-01T00:00:00.000Z");
      const taskData = {
        title: "Test Task",
        description: "Test Desc",
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
        dueDate: dueDate.toISOString(),
      };

      const expectedTask: ITask = { _id: "1", ...taskData, dueDate, userId: "user1" };
      taskEngineMock.create.mockResolvedValue(expectedTask);

      const result = await taskUseCase.createTask(taskData, mockUser);

      expect(result.title).toBe("Test Task");
      expect(taskEngineMock.create).toHaveBeenCalled();
      expect(socketEngineMock.emitTaskCreated).toHaveBeenCalledWith("user1", expectedTask);
    });
  });

  describe("getTasks", () => {
    it("should return tasks for a user", async () => {
      const task: ITask = {
        _id: "1",
        userId: "user1",
        title: "Task 1",
        status: TaskStatus.TODO,
        priority: TaskPriority.MEDIUM,
      };
      taskEngineMock.findAllByUser.mockResolvedValue({ tasks: [task], total: 1 });

      const result = await taskUseCase.getTasks({}, mockUser);

      expect(result.total).toBe(1);
      expect(result.tasks[0].title).toBe("Task 1");
    });
  });

  describe("updateTask", () => {
    it("should throw error if task not found", async () => {
      taskEngineMock.update.mockResolvedValue(null);

      await expect(taskUseCase.updateTask({ id: "task1" }, { title: "New Title" }, mockUser))
        .rejects.toThrow(ApiError);
    });

    it("should update task successfully", async () => {
      const updatedTask: ITask = { _id: "task1", title: "New Title", userId: "user1", status: TaskStatus.TODO, priority: TaskPriority.MEDIUM, description: "Desc" };
      taskEngineMock.update.mockResolvedValue(updatedTask);

      const result = await taskUseCase.updateTask({ id: "task1" }, { title: "New Title" }, mockUser);

      expect(result.title).toBe("New Title");
      expect(taskEngineMock.update).toHaveBeenCalledWith("task1", "user1", { title: "New Title" });
      expect(socketEngineMock.emitTaskUpdated).toHaveBeenCalledWith("user1", expect.objectContaining({ _id: "task1", title: "New Title" }));
    });
  });
});
