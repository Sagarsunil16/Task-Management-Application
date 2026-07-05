import mongoose, { Schema, Document } from "mongoose";
import { ITask } from "../../domain/entities/Task";
import { TaskStatus } from "../../domain/enums/TaskStatus";
import { TaskPriority } from "../../domain/enums/TaskPriority";

export type TaskDocument = Omit<ITask, "_id"> & Document;

const taskSchema = new Schema<TaskDocument>(
  {
    userId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    description: { type: String },
    status: {
      type: String,
      enum: Object.values(TaskStatus),
      default: TaskStatus.TODO,
      index: true,
    },
    priority: {
      type: String,
      enum: Object.values(TaskPriority),
      default: TaskPriority.MEDIUM,
      index: true,
    },
    dueDate: { type: Date },
  },
  { timestamps: true }
);

export const TaskModel = mongoose.model<TaskDocument>("Task", taskSchema);
