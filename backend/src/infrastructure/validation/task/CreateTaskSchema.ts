import Joi from "joi";
import { TaskStatus } from "../../../domain/enums/TaskStatus";
import { TaskPriority } from "../../../domain/enums/TaskPriority";

export const CreateTaskSchema = Joi.object({
  title: Joi.string()
    .trim()
    .min(3)
    .max(100)
    .required()
    .messages({
      "string.empty": "Title is required",
      "string.min": "Title must be at least 3 characters long",
    }),
  description: Joi.string().max(1000).allow("").optional(),
  status: Joi.string()
    .valid(...Object.values(TaskStatus))
    .optional(),
  priority: Joi.string()
    .valid(...Object.values(TaskPriority))
    .optional(),
  dueDate: Joi.date().iso().required().messages({
    "any.required": "Due date is required",
    "date.base": "Due date must be a valid date",
    "date.format": "Due date must be a valid ISO date",
  }),
  userId: Joi.string().required(),
});
