import React, { useEffect, useState, useMemo } from "react";
import type { TasksPageProps } from "./TasksPageProps";
import { PageContainer, PageHeader, PageTitle, HeaderActions } from "./TasksPage.styled";
import { FilterBar } from "../../components/molecule/FilterBar/FilterBar";
import { TaskList } from "../../components/organisms/TaskList/TaskList";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, createTask, updateTask, deleteTask } from "@/application/tasks/taskSlice";
import type { RootState, AppDispatch } from "@/application/store";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import { CustomButton } from "../../components/atoms/CustomButton/CustomButton";
import AddIcon from "@mui/icons-material/Add";
import { ConfirmDialog } from "../../components/molecule/ConfirmDialog/ConfirmDialog";
import { TaskForm } from "../../components/molecule/TaskForm/TaskForm";
import type { ITask } from "@/domain/task/entities/ITask";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import { Box } from "@mui/material";

export const TasksPage: React.FC<TasksPageProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading } = useSelector((state: RootState) => state.tasks);

  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "All">("All");

  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [editTask, setEditTask] = useState<ITask | null>(null);
  const [deleteTaskItem, setDeleteTaskItem] = useState<ITask | null>(null);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchStatus = statusFilter === "All" || task.status === statusFilter;
      const matchPriority = priorityFilter === "All" || task.priority === priorityFilter;
      return matchStatus && matchPriority;
    });
  }, [tasks, statusFilter, priorityFilter]);

  const handleCreateTask = async (data: CreateTaskDto) => {
    try {
      await dispatch(createTask(data)).unwrap();
      setCreateModalOpen(false);
    } catch (error) {
      // Error is handled by toast in slice, modal stays open
    }
  };

  const handleUpdateTask = async (data: CreateTaskDto) => {
    if (editTask) {
      try {
        await dispatch(updateTask({ id: editTask._id, data })).unwrap();
        setEditTask(null);
      } catch (error) {
        // Error is handled by toast in slice, modal stays open
      }
    }
  };

  const handleDeleteTask = async () => {
    if (deleteTaskItem) {
      try {
        await dispatch(deleteTask(deleteTaskItem._id)).unwrap();
        setDeleteTaskItem(null);
      } catch (error) {
        // Error is handled by toast in slice
      }
    }
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>All Tasks</PageTitle>
        <HeaderActions>
          <CustomButton variant="contained" startIcon={<AddIcon />} onClick={() => setCreateModalOpen(true)}>
            Create Task
          </CustomButton>
        </HeaderActions>
      </PageHeader>

      <Box sx={{ mb: 2 }}>
        <FilterBar
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
        />
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 4 }}>
        <TaskList
          tasks={filteredTasks}
          isLoading={loading && tasks.length === 0}
          onEditTask={setEditTask}
          onDeleteTask={setDeleteTaskItem}
        />
      </Box>

      {/* Create Modal */}
      <TaskForm
        open={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateTask}
        isLoading={loading}
      />

      {/* Edit Modal */}
      {editTask && (
        <TaskForm
          open={!!editTask}
          task={editTask}
          onClose={() => setEditTask(null)}
          onSubmit={handleUpdateTask}
          isLoading={loading}
        />
      )}

      {/* Delete Confirmation */}
      <ConfirmDialog
        open={!!deleteTaskItem}
        title="Delete Task"
        message={`Are you sure you want to delete the task "${deleteTaskItem?.title}"? This action cannot be undone.`}
        onConfirm={handleDeleteTask}
        onCancel={() => setDeleteTaskItem(null)}
        isLoading={loading}
      />
    </PageContainer>
  );
};
