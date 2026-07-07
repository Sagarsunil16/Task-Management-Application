import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import { ITask } from "@/domain/task/entities/ITask";
import { TaskRepository } from "@/infrastructure/repositories/task/TaskRepository";
import type { TaskQueryParams } from "@/infrastructure/repositories/task/TaskRepository";
import type { CreateTaskDto } from "@/infrastructure/repositories/task/dtos/CreateTaskDto";
import type { UpdateTaskDto } from "@/infrastructure/repositories/task/dtos/UpdateTaskDto";
import type { IDashboardStats } from "@/infrastructure/repositories/task/dtos/DashboardStatsDto";
import toast from "react-hot-toast";

interface TaskState {
  tasks: ITask[];
  totalTasks: number;
  dashboardStats: IDashboardStats | null;
  loading: boolean;
  error: string | null;
}

const initialState: TaskState = {
  tasks: [],
  totalTasks: 0,
  dashboardStats: null,
  loading: false,
  error: null,
};

export const fetchTasks = createAsyncThunk("tasks/fetchAll", async (params: TaskQueryParams | undefined, { rejectWithValue }) => {
  try {
    const data = await TaskRepository.getAllTasks(params);
    return data; // { tasks: ITask[], total: number }
  } catch (error: unknown) {
    const err = error as AxiosError<{ errorMessage: string }>;
    return rejectWithValue(err.response?.data?.errorMessage || "Failed to fetch tasks");
  }
});

export const fetchDashboardStats = createAsyncThunk("tasks/fetchStats", async (_, { rejectWithValue }) => {
  try {
    const stats = await TaskRepository.getDashboardStats();
    return stats;
  } catch (error: unknown) {
    const err = error as AxiosError<{ errorMessage: string }>;
    return rejectWithValue(err.response?.data?.errorMessage || "Failed to fetch dashboard stats");
  }
});

export const createTask = createAsyncThunk("tasks/create", async (data: CreateTaskDto, { rejectWithValue }) => {
  try {
    const task = await TaskRepository.createTask(data);
    toast.success("Task created successfully!");
    return task;
  } catch (error: unknown) {
    const err = error as AxiosError<{ errorMessage: string }>;
    toast.error(err.response?.data?.errorMessage || "Failed to create task");
    return rejectWithValue(err.response?.data?.errorMessage || "Failed to create task");
  }
});

export const updateTask = createAsyncThunk("tasks/update", async (payload: { id: string; data: UpdateTaskDto }, { rejectWithValue }) => {
  try {
    const task = await TaskRepository.updateTask(payload.id, payload.data);
    toast.success("Task updated successfully!");
    return task;
  } catch (error: unknown) {
    const err = error as AxiosError<{ errorMessage: string }>;
    toast.error(err.response?.data?.errorMessage || "Failed to update task");
    return rejectWithValue(err.response?.data?.errorMessage || "Failed to update task");
  }
});

export const deleteTask = createAsyncThunk("tasks/delete", async (id: string, { rejectWithValue }) => {
  try {
    await TaskRepository.deleteTask(id);
    toast.success("Task deleted successfully!");
    return id;
  } catch (error: unknown) {
    const err = error as AxiosError<{ errorMessage: string }>;
    toast.error(err.response?.data?.errorMessage || "Failed to delete task");
    return rejectWithValue(err.response?.data?.errorMessage || "Failed to delete task");
  }
});

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    // These will be used by socket.io to update state instantly without re-fetching
    socketTaskCreated: (state, action: PayloadAction<ITask>) => {
      // Check if it already exists to avoid duplicates (if we also dispatched the HTTP action)
      const exists = state.tasks.find((t) => t._id === action.payload._id);
      if (!exists) {
        state.tasks.push(action.payload);
      }
    },
    socketTaskUpdated: (state, action: PayloadAction<ITask>) => {
      const index = state.tasks.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    },
    socketTaskDeleted: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter((t) => t._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    // fetchTasks
    builder.addCase(fetchTasks.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchTasks.fulfilled, (state, action) => {
      state.loading = false;
      state.tasks = action.payload.tasks;
      state.totalTasks = action.payload.total;
    });
    builder.addCase(fetchTasks.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // fetchDashboardStats
    builder.addCase(fetchDashboardStats.fulfilled, (state, action) => {
      state.dashboardStats = action.payload;
    });

    // createTask (Optimistic or wait for fulfillment)
    builder.addCase(createTask.fulfilled, (state, action) => {
      const exists = state.tasks.find((t) => t._id === action.payload._id);
      if (!exists) {
        state.tasks.push(action.payload);
      }
    });

    // updateTask
    builder.addCase(updateTask.fulfilled, (state, action) => {
      const index = state.tasks.findIndex((t) => t._id === action.payload._id);
      if (index !== -1) {
        state.tasks[index] = action.payload;
      }
    });

    // deleteTask
    builder.addCase(deleteTask.fulfilled, (state, action) => {
      state.tasks = state.tasks.filter((t) => t._id !== action.payload);
    });
  },
});

export const { socketTaskCreated, socketTaskUpdated, socketTaskDeleted } = taskSlice.actions;

export default taskSlice.reducer;
