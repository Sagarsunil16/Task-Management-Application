import { ISocketEngine } from "./ISocketEngine";
import { ISocketService } from "../../infrastructure/webSocket/ISocketService";
import { ITask } from "../../domain/entities/Task";

export class SocketEngine implements ISocketEngine {
  constructor(private socketService: ISocketService) {}

  emitTaskCreated(userId: string, task: ITask): void {
    this.socketService.emitToUser(userId, "TASK_CREATED", task as unknown as Record<string, unknown>);
  }

  emitTaskUpdated(userId: string, task: ITask): void {
    this.socketService.emitToUser(userId, "TASK_UPDATED", task as unknown as Record<string, unknown>);
  }

  emitTaskDeleted(userId: string, taskId: string): void {
    this.socketService.emitToUser(userId, "TASK_DELETED", { taskId });
  }
}
