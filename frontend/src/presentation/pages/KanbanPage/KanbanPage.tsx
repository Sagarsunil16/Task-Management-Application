import React, { useEffect, useState } from "react";
import type { KanbanPageProps } from "./KanbanPageProps";
import { PageContainer, PageHeader, PageTitle } from "./KanbanPage.styled";
import { KanbanBoard } from "../../components/organisms/KanbanBoard/KanbanBoard";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, createTask, updateTask, deleteTask } from "@/application/tasks/taskSlice";
import type { RootState, AppDispatch } from "@/application/store";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { ConfirmDialog } from "../../components/molecule/ConfirmDialog/ConfirmDialog";
import { TaskForm } from "../../components/molecule/TaskForm/TaskForm";
import type { ITask } from "@/domain/task/entities/ITask";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import { Box, CircularProgress } from "@mui/material";

export const KanbanPage: React.FC<KanbanPageProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading } = useSelector((state: RootState) => state.tasks);

  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [createTaskInitialStatus, setCreateTaskInitialStatus] = useState<TaskStatus>(TaskStatus.TODO);
  const [editTask, setEditTask] = useState<ITask | null>(null);
  const [deleteTaskItem, setDeleteTaskItem] = useState<ITask | null>(null);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleCreateTask = async (data: CreateTaskDto) => {
    try {
      await dispatch(createTask(data)).unwrap();
      setCreateModalOpen(false);
    } catch (error) {
      // Error handled by toast, modal stays open
    }
  };

  const handleUpdateTask = async (data: CreateTaskDto) => {
    if (editTask) {
      try {
        await dispatch(updateTask({ id: editTask._id, data })).unwrap();
        setEditTask(null);
      } catch (error) {
        // Error handled by toast, modal stays open
      }
    }
  };

  const handleDeleteTask = async () => {
    if (deleteTaskItem) {
      try {
        await dispatch(deleteTask(deleteTaskItem._id)).unwrap();
        setDeleteTaskItem(null);
      } catch (error) {
        // Error handled by toast
      }
    }
  };

  const handleStatusChange = (taskId: string, newStatus: TaskStatus) => {
    dispatch(updateTask({ id: taskId, data: { status: newStatus } }));
  };

  const handleCreateTaskClick = (status: TaskStatus) => {
    setCreateTaskInitialStatus(status);
    setCreateModalOpen(true);
  };

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Kanban Board</PageTitle>
      </PageHeader>

      <Box sx={{ flex: 1, position: "relative", width: "100%", minWidth: 0 }}>
        {loading && tasks.length === 0 ? (
          <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
            <CircularProgress />
          </Box>
        ) : (
          <KanbanBoard
            tasks={tasks}
            onTaskStatusChange={handleStatusChange}
            onEditTask={setEditTask}
            onDeleteTask={setDeleteTaskItem}
            onCreateTaskInColumn={handleCreateTaskClick}
          />
        )}
      </Box>

      {/* Create Modal */}
      <TaskForm
        open={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onSubmit={handleCreateTask}
        isLoading={loading}
        initialStatus={createTaskInitialStatus}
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
