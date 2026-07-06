import { configureStore } from "@reduxjs/toolkit";
import authReducer from "@/application/auth/authSlice";
import taskReducer from "@/application/tasks/taskSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: taskReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
