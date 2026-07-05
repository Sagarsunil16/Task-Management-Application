import { ITask } from "../../domain/entities/Task";

export interface ISocketEngine {
  emitTaskCreated(userId: string, task: ITask): void;
  emitTaskUpdated(userId: string, task: ITask): void;
  emitTaskDeleted(userId: string, taskId: string): void;
}
