import React, { useEffect, useState } from "react";
import type { DashboardPageProps } from "./DashboardPageProps";
import { PageContainer, PageHeader, PageTitle, SectionTitle } from "./DashboardPage.styled";
import { DashboardStats } from "../../components/organisms/DashboardStats/DashboardStats";
import { TaskList } from "../../components/organisms/TaskList/TaskList";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, fetchDashboardStats, updateTask, deleteTask } from "@/application/tasks/taskSlice";
import type { RootState, AppDispatch } from "@/application/store";
import { Box } from "@mui/material";
import { ConfirmDialog } from "../../components/molecule/ConfirmDialog/ConfirmDialog";
import { TaskForm } from "../../components/molecule/TaskForm/TaskForm";
import type { ITask } from "@/domain/task/entities/ITask";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";

export const DashboardPage: React.FC<DashboardPageProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, dashboardStats, loading } = useSelector((state: RootState) => state.tasks);

  const [editTask, setEditTask] = useState<ITask | null>(null);
  const [deleteTaskItem, setDeleteTaskItem] = useState<ITask | null>(null);

  useEffect(() => {
    dispatch(fetchDashboardStats());
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleUpdateTask = async (data: CreateTaskDto) => {
    if (editTask) {
      await dispatch(updateTask({ id: editTask._id, data }));
      setEditTask(null);
    }
  };

  const handleDeleteTask = async () => {
    if (deleteTaskItem) {
      await dispatch(deleteTask(deleteTaskItem._id));
      setDeleteTaskItem(null);
    }
  };

  // Only show the 5 most recently created tasks on the dashboard
  const recentTasks = [...tasks].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <PageContainer>
      <PageHeader>
        <PageTitle>Dashboard</PageTitle>
      </PageHeader>

      <DashboardStats stats={dashboardStats} isLoading={loading && !dashboardStats} />

      <Box>
        <SectionTitle>Recent Tasks</SectionTitle>
        <TaskList
          tasks={recentTasks}
          isLoading={loading && tasks.length === 0}
          onEditTask={setEditTask}
          onDeleteTask={setDeleteTaskItem}
        />
      </Box>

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
