import { ITaskRepository } from "./ITaskRepository";
import { ITask } from "../../domain/entities/Task";
import { TaskModel } from "../../infrastructure/models/TaskModel";
import { IGetTasksQueryDto } from "../../domain/dtos/task/GetTasksQueryDto";
import { IDashboardActivityPoint, IDashboardStats } from "../../domain/dtos/task/TaskResponseDto";
import { TaskStatus } from "../../domain/enums/TaskStatus";
import { SortOrder } from "mongoose";

export class TaskRepository implements ITaskRepository {
  async findAllByUser(query: IGetTasksQueryDto): Promise<{ tasks: ITask[]; total: number }> {
    const { userId, status, priority, sortBy = "createdAt", order = "desc", page = 1, limit = 10, search } = query;

    const filter: Record<string, unknown> = { userId };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    const sortOptions: Record<string, SortOrder> = {};
    sortOptions[sortBy] = order === "asc" ? 1 : -1;

    const skip = (page - 1) * limit;

    const [tasks, total] = await Promise.all([
      TaskModel.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(limit)
        .lean(),
      TaskModel.countDocuments(filter),
    ]);

    return { tasks: tasks as unknown as ITask[], total };
  }

  async findById(taskId: string, userId: string): Promise<ITask | null> {
    const task = await TaskModel.findOne({ _id: taskId, userId }).lean();
    return task ? (task as unknown as ITask) : null;
  }

  async create(task: Omit<ITask, "_id" | "createdAt" | "updatedAt">): Promise<ITask> {
    const newTask = new TaskModel(task);
    const savedTask = await newTask.save();
    return savedTask.toObject() as unknown as ITask;
  }

  async update(taskId: string, userId: string, data: Partial<ITask>): Promise<ITask | null> {
    const updatedTask = await TaskModel.findOneAndUpdate(
      { _id: taskId, userId },
      { $set: data },
      { new: true, runValidators: true }
    ).lean();
    return updatedTask ? (updatedTask as unknown as ITask) : null;
  }

  async delete(taskId: string, userId: string): Promise<boolean> {
    const result = await TaskModel.deleteOne({ _id: taskId, userId });
    return result.deletedCount > 0;
  }

  async deleteTasksByUserId(userId: string): Promise<boolean> {
    const result = await TaskModel.deleteMany({ userId });
    return result.deletedCount > 0;
  }

  async getDashboardStats(userId: string): Promise<IDashboardStats> {
    const activityStart = new Date();
    activityStart.setUTCHours(0, 0, 0, 0);
    activityStart.setUTCDate(activityStart.getUTCDate() - 6);

    const [statusStats, priorityStats, total, overdue, recentActivity, createdActivity, completedActivity] = await Promise.all([
      TaskModel.aggregate<{ _id: string; count: number }>([
        { $match: { userId } },
        { $group: { _id: "$status", count: { $sum: 1 } } }
      ]),
      TaskModel.aggregate<{ _id: string; count: number }>([
        { $match: { userId } },
        { $group: { _id: "$priority", count: { $sum: 1 } } }
      ]),
      TaskModel.countDocuments({ userId }),
      TaskModel.countDocuments({
        userId,
        dueDate: { $lt: new Date() },
        status: { $ne: TaskStatus.DONE },
      }),
      TaskModel.find({ userId }).sort({ updatedAt: -1 }).limit(5).lean(),
      TaskModel.aggregate<{ _id: string; count: number }>([
        { $match: { userId, createdAt: { $gte: activityStart } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } }, count: { $sum: 1 } } },
      ]),
      TaskModel.aggregate<{ _id: string; count: number }>([
        { $match: { userId, status: TaskStatus.DONE, updatedAt: { $gte: activityStart } } },
        { $group: { _id: { $dateToString: { format: "%Y-%m-%d", date: "$updatedAt" } }, count: { $sum: 1 } } },
      ]),
    ]);

    const byStatus = statusStats.reduce<IDashboardStats["byStatus"]>((acc, curr) => {
      acc[curr._id as keyof IDashboardStats["byStatus"]] = curr.count;
      return acc;
    }, {});

    const byPriority = priorityStats.reduce<IDashboardStats["byPriority"]>((acc, curr) => {
      acc[curr._id as keyof IDashboardStats["byPriority"]] = curr.count;
      return acc;
    }, {});

    const createdByDate = new Map(createdActivity.map(({ _id, count }) => [_id, count]));
    const completedByDate = new Map(completedActivity.map(({ _id, count }) => [_id, count]));
    const activity: IDashboardActivityPoint[] = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(activityStart);
      date.setUTCDate(activityStart.getUTCDate() + index);
      const dateKey = date.toISOString().slice(0, 10);

      return {
        date: dateKey,
        created: createdByDate.get(dateKey) ?? 0,
        completed: completedByDate.get(dateKey) ?? 0,
      };
    });
    
    return { total, overdue, byStatus, byPriority, recentActivity: recentActivity as unknown as ITask[], activity };
  }
}
