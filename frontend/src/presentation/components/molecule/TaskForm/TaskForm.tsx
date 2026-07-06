import React, { useEffect } from "react";
import type { TaskFormProps } from "./TaskFormProps";
import { StyledDialog, StyledTitle, FormContainer, StyledActions, Row } from "./TaskForm.styled";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { TextField, MenuItem } from "@mui/material";
import { CustomButton } from "../../atoms/CustomButton/CustomButton";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import dayjs from "dayjs";

export const TaskForm: React.FC<TaskFormProps> = ({ open, task, onClose, onSubmit, isLoading }) => {
  const schema = React.useMemo(() => {
    return yup.object().shape({
      title: yup.string().required("Title is required").max(100, "Title must be at most 100 characters"),
      description: yup.string().max(500, "Description must be at most 500 characters"),
      status: yup.mixed<TaskStatus>().oneOf(Object.values(TaskStatus)).required("Status is required"),
      priority: yup.mixed<TaskPriority>().oneOf(Object.values(TaskPriority)).required("Priority is required"),
      dueDate: yup
        .date()
        .transform((value, originalValue) => (originalValue === "" ? null : value))
        .required("Due date is required")
        .typeError("Please enter a valid date")
        .test("not-in-past", "Due date cannot be in the past", (value) => {
          if (!value) return true;
          // If editing and the date is the same as before, allow it
          if (task && task.dueDate && dayjs(value).isSame(dayjs(task.dueDate), "day")) {
            return true;
          }
          const today = dayjs().startOf("day");
          return !dayjs(value).isBefore(today);
        }),
    });
  }, [task]);
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CreateTaskDto>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      title: "",
      description: "",
      status: TaskStatus.TODO,
      priority: TaskPriority.MEDIUM,
      dueDate: "",
    },
  });

  useEffect(() => {
    if (open) {
      if (task) {
        reset({
          title: task.title,
          description: task.description || "",
          status: task.status,
          priority: task.priority,
          dueDate: task.dueDate ? dayjs(task.dueDate).format("YYYY-MM-DD") : "",
        });
      } else {
        reset({
          title: "",
          description: "",
          status: TaskStatus.TODO,
          priority: TaskPriority.MEDIUM,
          dueDate: "",
        });
      }
    }
  }, [open, task, reset]);

  const handleFormSubmit = (data: CreateTaskDto) => {
    const formattedData = { ...data };
    
    // Convert empty/invalid values to null so backend unsets it, otherwise convert to ISO string
    if (!formattedData.dueDate || isNaN(new Date(formattedData.dueDate).getTime())) {
      (formattedData as any).dueDate = null;
    } else {
      formattedData.dueDate = new Date(formattedData.dueDate).toISOString();
    }
    
    onSubmit(formattedData);
  };

  return (
    <StyledDialog open={open} onClose={isLoading ? undefined : onClose} maxWidth="sm" fullWidth>
      <StyledTitle>{task ? "Edit Task" : "Create New Task"}</StyledTitle>
      
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <FormContainer>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Task Title"
                fullWidth
                error={!!errors.title}
                helperText={errors.title?.message}
                disabled={isLoading}
              />
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Description"
                multiline
                rows={3}
                fullWidth
                error={!!errors.description}
                helperText={errors.description?.message}
                disabled={isLoading}
              />
            )}
          />

          <Row>
            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Status"
                  fullWidth
                  error={!!errors.status}
                  helperText={errors.status?.message}
                  disabled={isLoading}
                >
                  {Object.values(TaskStatus).map((status) => (
                    <MenuItem key={status} value={status}>
                      {status}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />

            <Controller
              name="priority"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  select
                  label="Priority"
                  fullWidth
                  error={!!errors.priority}
                  helperText={errors.priority?.message}
                  disabled={isLoading}
                >
                  {Object.values(TaskPriority).map((priority) => (
                    <MenuItem key={priority} value={priority}>
                      {priority}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
          </Row>

          <Controller
            name="dueDate"
            control={control}
            render={({ field }) => (
              <TextField
                {...field}
                label="Due Date"
                type="date"
                fullWidth
                variant="outlined"
                slotProps={{
                  inputLabel: { shrink: true },
                  htmlInput: { min: dayjs().format("YYYY-MM-DD") }
                }}
                error={!!errors.dueDate}
                helperText={errors.dueDate?.message}
                disabled={isLoading}
              />
            )}
          />
        </FormContainer>

        <StyledActions>
          <CustomButton variant="outlined" onClick={onClose} disabled={isLoading}>
            Cancel
          </CustomButton>
          <CustomButton type="submit" variant="contained" disabled={isLoading}>
            {isLoading ? "Saving..." : task ? "Update Task" : "Create Task"}
          </CustomButton>
        </StyledActions>
      </form>
    </StyledDialog>
  );
};
