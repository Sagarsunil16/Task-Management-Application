import { beforeEach, describe, expect, it, jest } from "@jest/globals";
import { TaskStatus } from "../domain/enums/TaskStatus";
import { TaskModel } from "../infrastructure/models/TaskModel";
import { TaskRepository } from "../repositories/taskRepository/TaskRepository";
import { ITask } from "../domain/entities/Task";

describe("TaskRepository dashboard statistics", () => {
  const repository = new TaskRepository();

  beforeEach(() => {
    jest.restoreAllMocks();
  });

  it("counts only the user's unfinished past-due tasks as overdue", async () => {
    jest.spyOn(TaskModel, "aggregate")
      .mockResolvedValueOnce([{ _id: TaskStatus.TODO, count: 2 }] as never)
      .mockResolvedValueOnce([] as never)
      .mockResolvedValue([] as never);

    const countDocuments = jest.spyOn(TaskModel, "countDocuments")
      .mockResolvedValueOnce(3 as never)
      .mockResolvedValueOnce(2 as never)
      .mockResolvedValue(0 as never);

    const lean = jest.fn(async (): Promise<ITask[]> => []);
    const limit = jest.fn().mockReturnValue({ lean });
    const sort = jest.fn().mockReturnValue({ limit });
    jest.spyOn(TaskModel, "find").mockReturnValue({ sort } as never);

    const stats = await repository.getDashboardStats("user-1");

    expect(stats.overdue).toBe(2);
    const overdueFilter = countDocuments.mock.calls[1][0] as unknown;
    expect(overdueFilter).toEqual({
      userId: "user-1",
      dueDate: { $lt: expect.any(Date) },
      status: { $ne: TaskStatus.DONE },
    });
  });
});
