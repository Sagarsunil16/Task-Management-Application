import Joi from "joi";
import { TaskStatus } from "../../../domain/enums/TaskStatus";
import { TaskPriority } from "../../../domain/enums/TaskPriority";

export const GetTasksQuerySchema = Joi.object({
  status: Joi.string()
    .valid(...Object.values(TaskStatus))
    .optional(),
  priority: Joi.string()
    .valid(...Object.values(TaskPriority))
    .optional(),
  sortBy: Joi.string().optional(),
  order: Joi.string().valid("asc", "desc").optional(),
  page: Joi.number().integer().min(1).optional(),
  limit: Joi.number().integer().min(1).optional(),
  search: Joi.string().allow("").optional(),
});
