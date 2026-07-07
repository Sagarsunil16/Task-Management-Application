import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import type { TasksPageProps } from "./TasksPageProps";
import { 
  PageContainer, 
  PageHeader, 
  PageTitle, 
  FloatingActionButton, 
  FabTooltip 
} from "./TasksPage.styled";
import { FilterBar } from "../../components/molecule/FilterBar/FilterBar";
import { TaskList } from "../../components/organisms/TaskList/TaskList";
import { useDispatch, useSelector } from "react-redux";
import { fetchTasks, createTask, updateTask, deleteTask } from "@/application/tasks/taskSlice";
import type { RootState, AppDispatch } from "@/application/store";
import { TaskStatus } from "@/domain/task/enums/TaskStatus";
import { TaskPriority } from "@/domain/task/enums/TaskPriority";
import AddIcon from "@mui/icons-material/Add";
import { ConfirmDialog } from "../../components/molecule/ConfirmDialog/ConfirmDialog";
import { TaskForm } from "../../components/molecule/TaskForm/TaskForm";
import type { ITask } from "@/domain/task/entities/ITask";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import { Box, Pagination } from "@mui/material";
import type { TaskQueryParams } from "@/infrastructure/repositories/task/TaskRepository";

export const TasksPage: React.FC<TasksPageProps> = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, totalTasks, loading } = useSelector((state: RootState) => state.tasks);

  const [statusFilter, setStatusFilter] = useState<TaskStatus | "All">("All");
  const [priorityFilter, setPriorityFilter] = useState<TaskPriority | "All">("All");
  const [sortBy, setSortBy] = useState<string>("dueDate");
  const [page, setPage] = useState<number>(1);

  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [editTask, setEditTask] = useState<ITask | null>(null);
  const [deleteTaskItem, setDeleteTaskItem] = useState<ITask | null>(null);

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get("search") || undefined;

  useEffect(() => {
    // Reset page to 1 when filters or search changes
    setPage(1);
  }, [statusFilter, priorityFilter, sortBy, searchQuery]);

  useEffect(() => {
    const params: TaskQueryParams = { page, limit: 10 };
    if (searchQuery) params.search = searchQuery;
    if (statusFilter !== "All") params.status = statusFilter;
    if (priorityFilter !== "All") params.priority = priorityFilter;
    if (sortBy) params.sortBy = sortBy;

    dispatch(fetchTasks(params));
  }, [dispatch, searchQuery, statusFilter, priorityFilter, sortBy, page]);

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
        <PageTitle>Task Management</PageTitle>
      </PageHeader>

      <Box sx={{ mb: 2 }}>
        <FilterBar
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          sortBy={sortBy}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
          onSortChange={setSortBy}
        />
      </Box>

      <Box sx={{ flex: 1, overflowY: "auto", pb: 4, width: "100%", minWidth: 0 }}>
        <TaskList
          tasks={tasks}
          isLoading={loading && tasks.length === 0}
          currentPage={page}
          pageSize={10}
          totalTasks={totalTasks}
          onPageChange={setPage}
          onEditTask={setEditTask}
          onDeleteTask={setDeleteTaskItem}
        />
        
        {totalTasks > 10 && (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Pagination 
              count={Math.ceil(totalTasks / 10)} 
              page={page} 
              onChange={(_, value) => setPage(value)} 
              color="primary" 
              shape="rounded"
            />
          </Box>
        )}
      </Box>

      {/* Contextual FAB */}
      <FloatingActionButton onClick={() => setCreateModalOpen(true)}>
        <AddIcon className="fab-icon" sx={{ fontSize: 32, transition: "transform 0.3s ease" }} />
        <FabTooltip className="fab-tooltip">
          Create New Task
        </FabTooltip>
      </FloatingActionButton>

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
