import React, { useEffect } from "react";
import type { TaskFormProps } from "./TaskFormProps";
import { 
  StyledDialog, ModalHeader, HeaderIconContainer, ModalBody, 
  FieldContainer, FieldLabel, StyledInput, ErrorText, 
  RichTextContainer,
  TwoColumnGrid, PriorityContainer, PriorityButton,
  StyledSelectWrapper, StyledSelect, SelectIconWrapper,
  ModalFooter, CancelButton, CreateButton
} from "./TaskForm.styled";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { Box, Typography, IconButton } from "@mui/material";
import AddTaskIcon from "@mui/icons-material/AddTask";
import CloseIcon from "@mui/icons-material/Close";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import dayjs from "dayjs";

export const TaskForm: React.FC<TaskFormProps> = ({ open, task, onClose, onSubmit, isLoading, initialStatus }) => {
  const schema = React.useMemo(() => {
    return yup.object().shape({
      title: yup
        .string()
        .trim()
        .min(3, "Title must be at least 3 characters")
        .max(100, "Title must be at most 100 characters")
        .required("Title is required"),
      description: yup.string().max(2000, "Description is too long"),
      status: yup.mixed<TaskStatus>().oneOf(Object.values(TaskStatus)).required("Status is required"),
      priority: yup.mixed<TaskPriority>().oneOf(Object.values(TaskPriority)).required("Priority is required"),
      dueDate: yup
        .string()
        .required("Due date is required")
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
  }, [task]) as yup.ObjectSchema<CreateTaskDto>;
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CreateTaskDto>({
    resolver: yupResolver(schema) as any,
    defaultValues: {
      title: "",
      description: "",
      status: initialStatus ?? TaskStatus.TODO,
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
          status: initialStatus ?? TaskStatus.TODO,
          priority: TaskPriority.MEDIUM,
          dueDate: "",
        });
      }
    }
  }, [open, task, reset, initialStatus]);

  const isFormBusy = Boolean(isLoading || isSubmitting);

  const handleFormSubmit = async (data: CreateTaskDto) => {
    if (isFormBusy) return;

    const formattedData: CreateTaskDto = {
      ...data,
      title: data.title.trim(),
      dueDate: data.dueDate && !Number.isNaN(new Date(data.dueDate).getTime())
        ? new Date(data.dueDate).toISOString()
        : undefined,
    };
    
    await onSubmit(formattedData);
  };

  return (
    <StyledDialog open={open} onClose={isFormBusy ? undefined : onClose} maxWidth={false}>
      <ModalHeader>
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <HeaderIconContainer>
            <AddTaskIcon />
          </HeaderIconContainer>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: "var(--text-primary)", fontFamily: "'Inter', sans-serif", fontSize: "24px" }}>
              {task ? "Edit Task" : "Create New Task"}
            </Typography>
            <Typography variant="body2" sx={{ color: "var(--text-secondary)", fontFamily: "'Inter', sans-serif" }}>
              {task ? "Update the details of the task" : "Fill in the details to add a task to TaskFlow"}
            </Typography>
          </Box>
        </Box>
        <IconButton aria-label="Close task form" onClick={onClose} disabled={isFormBusy} sx={{ color: "var(--text-secondary)", "&:hover": { bgcolor: "var(--hover-bg)" } }}>
          <CloseIcon />
        </IconButton>
      </ModalHeader>
      
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <ModalBody>
          <Controller
            name="title"
            control={control}
            render={({ field }) => (
              <FieldContainer>
                <FieldLabel htmlFor="task-title">Task Title</FieldLabel>
                <StyledInput
                  {...field}
                  id="task-title"
                  placeholder="e.g. Q4 Financial Audit Report"
                  disabled={isFormBusy}
                  hasError={!!errors.title}
                />
                {errors.title && <ErrorText>{errors.title.message}</ErrorText>}
              </FieldContainer>
            )}
          />

          <Controller
            name="description"
            control={control}
            render={({ field }) => (
              <FieldContainer>
                <FieldLabel>Description</FieldLabel>
                <RichTextContainer hasError={!!errors.description}>
                  <ReactQuill
                    theme="snow"
                    value={field.value}
                    onChange={field.onChange}
                    readOnly={isFormBusy}
                    placeholder="Describe the scope and requirements of this task..."
                  />
                </RichTextContainer>
                {errors.description && <ErrorText>{errors.description.message}</ErrorText>}
              </FieldContainer>
            )}
          />

          <TwoColumnGrid>
            <Controller
              name="priority"
              control={control}
              render={({ field }) => (
                <FieldContainer>
                  <FieldLabel>Priority</FieldLabel>
                  <PriorityContainer>
                    <PriorityButton type="button" selected={field.value === TaskPriority.LOW} onClick={() => field.onChange(TaskPriority.LOW)} disabled={isFormBusy}>Low</PriorityButton>
                    <PriorityButton type="button" selected={field.value === TaskPriority.MEDIUM} onClick={() => field.onChange(TaskPriority.MEDIUM)} disabled={isFormBusy}>Medium</PriorityButton>
                    <PriorityButton type="button" selected={field.value === TaskPriority.HIGH} onClick={() => field.onChange(TaskPriority.HIGH)} disabled={isFormBusy}>High</PriorityButton>
                  </PriorityContainer>
                  {errors.priority && <ErrorText>{errors.priority.message}</ErrorText>}
                </FieldContainer>
              )}
            />

            <Controller
              name="status"
              control={control}
              render={({ field }) => (
                <FieldContainer>
                  <FieldLabel htmlFor="task-status">Status</FieldLabel>
                  <StyledSelectWrapper>
                    <StyledSelect {...field} id="task-status" disabled={isFormBusy}>
                      {Object.values(TaskStatus).map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </StyledSelect>
                    <SelectIconWrapper>
                      <ExpandMoreIcon />
                    </SelectIconWrapper>
                  </StyledSelectWrapper>
                  {errors.status && <ErrorText>{errors.status.message}</ErrorText>}
                </FieldContainer>
              )}
            />

            <Controller
              name="dueDate"
              control={control}
              render={({ field }) => (
                <FieldContainer>
                  <FieldLabel htmlFor="task-due-date">Due Date</FieldLabel>
                  <Box>
                    <StyledInput
                      {...field}
                      id="task-due-date"
                      type="date"
                      min={dayjs().format("YYYY-MM-DD")}
                      disabled={isFormBusy}
                      hasError={!!errors.dueDate}
                      style={{ paddingRight: "16px" }}
                    />
                  </Box>
                  {errors.dueDate && <ErrorText>{errors.dueDate.message}</ErrorText>}
                </FieldContainer>
              )}
            />
          </TwoColumnGrid>
        </ModalBody>

        <ModalFooter>
          <CancelButton type="button" onClick={onClose} disabled={isFormBusy}>
            Cancel
          </CancelButton>
          <CreateButton type="submit" disabled={isFormBusy}>
            {isFormBusy ? "Saving..." : task ? "Update Task" : "Create Task"}
          </CreateButton>
        </ModalFooter>
      </form>
    </StyledDialog>
  );
};
