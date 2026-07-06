import mongoose, { Schema, Document } from "mongoose";
import { ITask } from "../../domain/entities/Task";
import { TaskStatus } from "../../domain/enums/TaskStatus";
import { TaskPriority } from "../../domain/enums/TaskPriority";

export type TaskDocument = Omit<ITask, "_id"> & Document;

const taskSchema = new Schema<TaskDocument>(
  {
    userId: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: Object.values(TaskStatus),
      default: TaskStatus.TODO,
    },
    priority: {
      type: String,
      enum: Object.values(TaskPriority),
      default: TaskPriority.MEDIUM,
    },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

taskSchema.index({ userId: 1, status: 1, priority: 1, createdAt: -1 });
taskSchema.index({ userId: 1, dueDate: 1 });

export const TaskModel = mongoose.model<TaskDocument>("Task", taskSchema);
