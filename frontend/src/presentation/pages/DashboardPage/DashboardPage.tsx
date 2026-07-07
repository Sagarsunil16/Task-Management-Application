import React, { useEffect, useState } from "react";
import type { DashboardPageProps } from "./DashboardPageProps";
import { 
  PageContainer, 
  PageHeader, 
  HeaderTextGroup, 
  PageTitle, 
  PageSubtitle, 
  QuickAddButton,
  BentoGrid,
  ChartCard,
  ActivityCard,
  SectionTitle,
  SectionSubtitle
} from "./DashboardPage.styled";
import { DashboardStats } from "../../components/organisms/DashboardStats/DashboardStats";
import { TaskList } from "../../components/organisms/TaskList/TaskList";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, fetchDashboardStats, createTask, updateTask, deleteTask } from "@/application/tasks/taskSlice";
import type { RootState, AppDispatch } from "@/application/store";
import { Box, Typography } from "@mui/material";
import { ConfirmDialog } from "../../components/molecule/ConfirmDialog/ConfirmDialog";
import { TaskForm } from "../../components/molecule/TaskForm/TaskForm";
import type { ITask } from "@/domain/task/entities/ITask";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import AddIcon from "@mui/icons-material/Add";
import EditNoteIcon from "@mui/icons-material/EditNote";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import PriorityHighIcon from "@mui/icons-material/PriorityHigh";
import { DashboardActivityChart } from "../../components/organisms/DashboardActivityChart/DashboardActivityChart";

export const DashboardPage: React.FC<DashboardPageProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, dashboardStats, loading } = useSelector((state: RootState) => state.tasks);
  const { user } = useSelector((state: RootState) => state.auth);

  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [editTask, setEditTask] = useState<ITask | null>(null);
  const [deleteTaskItem, setDeleteTaskItem] = useState<ITask | null>(null);

  useEffect(() => {
    dispatch(fetchDashboardStats());
    dispatch(fetchTasks());
  }, [dispatch]);

  const handleCreateTask = async (data: CreateTaskDto) => {
    await dispatch(createTask(data)).unwrap();
    setIsTaskFormOpen(false);
  };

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

  const recentActivity = dashboardStats?.recentActivity || [];

  return (
    <PageContainer>
      <PageHeader>
        <HeaderTextGroup>
          <PageTitle>Welcome back, {user?.name || "Director"}</PageTitle>
          <PageSubtitle>Here's a snapshot of your organizational performance.</PageSubtitle>
        </HeaderTextGroup>
        <QuickAddButton onClick={() => setIsTaskFormOpen(true)}>
          <AddIcon sx={{ fontSize: 20 }} />
          Quick Add Task
        </QuickAddButton>
      </PageHeader>

      <DashboardStats stats={dashboardStats} isLoading={loading && !dashboardStats} />

      <BentoGrid>
        <ChartCard>
          <SectionTitle>Weekly Task Activity</SectionTitle>
          <SectionSubtitle>Tasks created and completed over the last seven days</SectionSubtitle>
          <DashboardActivityChart
            activity={dashboardStats?.activity ?? []}
            isLoading={loading && !dashboardStats}
          />
        </ChartCard>
        <ActivityCard>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 4 }}>
            <SectionTitle>Recent Activity</SectionTitle>
          </Box>

          <Box sx={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 3, pr: 1, "&::-webkit-scrollbar": { width: "6px" }, "&::-webkit-scrollbar-thumb": { background: "var(--border-variant)", borderRadius: "10px" } }}>
            {recentActivity.length === 0 ? (
              <Typography sx={{ color: "var(--text-secondary)", fontSize: "14px" }}>No recent activity.</Typography>
            ) : (
              recentActivity.map((activity, index) => {
                const isCompleted = activity.status === "Done";
                const isUrgent = activity.priority === "High";
                
                let Icon = EditNoteIcon;
                let iconBg = "rgba(0, 61, 155, 0.1)";
                let iconColor = "#003d9b";
                let actionText = "Task Updated:";
                
                if (isCompleted) {
                  Icon = TaskAltIcon;
                  iconBg = "#f0fdf4";
                  iconColor = "#15803d";
                  actionText = "Task Completed:";
                } else if (isUrgent) {
                  Icon = PriorityHighIcon;
                  iconBg = "rgba(255, 218, 214, 0.3)";
                  iconColor = "#ba1a1a";
                  actionText = "Urgent Update:";
                }

                // Simple relative time approximation
                const timeDiff = Date.now() - new Date(activity.updatedAt).getTime();
                const minutes = Math.floor(timeDiff / 60000);
                const hours = Math.floor(minutes / 60);
                const days = Math.floor(hours / 24);
                
                let timeStr = `${minutes} minutes ago`;
                if (days > 0) timeStr = `${days} days ago`;
                else if (hours > 0) timeStr = `${hours} hours ago`;

                return (
                  <Box key={index} sx={{ display: "flex", gap: 2, cursor: "pointer", "&:hover .icon-box": { transform: "scale(1.1)" } }}>
                    <Box className="icon-box" sx={{ flexShrink: 0, width: 44, height: 44, borderRadius: "12px", backgroundColor: iconBg, display: "flex", alignItems: "center", justifyContent: "center", color: iconColor, transition: "transform 0.2s" }}>
                      <Icon />
                    </Box>
                    <Box sx={{ borderBottom: "1px solid var(--border-variant-soft)", pb: 2, width: "100%" }}>
                      <Typography sx={{ fontSize: "14px", fontWeight: 500, color: "var(--text-primary)", lineHeight: 1.2 }}>
                        {actionText} <span style={{ fontWeight: 700 }}>{activity.title}</span>
                      </Typography>
                      <Typography sx={{ fontSize: "12px", color: "var(--text-secondary)", mt: 0.5 }}>
                        Status: {activity.status} | Priority: {activity.priority}
                      </Typography>
                      <Typography sx={{ fontSize: "10px", color: "var(--text-outline)", mt: 1, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em" }}>
                        {timeStr}
                      </Typography>
                    </Box>
                  </Box>
                );
              })
            )}
          </Box>
        </ActivityCard>
      </BentoGrid>

      {/* Task List Section */}
      <Box sx={{ background: "rgba(255, 255, 255, 0.7)", backdropFilter: "blur(12px)", border: "1px solid rgba(195, 198, 214, 0.3)", borderRadius: "16px", overflow: "hidden" }}>
        <TaskList
          tasks={recentTasks}
          isLoading={loading && tasks.length === 0}
          onEditTask={setEditTask}
          onDeleteTask={setDeleteTaskItem}
        />
      </Box>

      {/* Create Modal */}
      {isTaskFormOpen && (
        <TaskForm
          open={isTaskFormOpen}
          onClose={() => setIsTaskFormOpen(false)}
          onSubmit={handleCreateTask}
          isLoading={loading}
        />
      )}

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
