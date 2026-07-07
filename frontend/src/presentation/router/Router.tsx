import { createBrowserRouter, Navigate } from "react-router-dom";
import { ProtectedRoute } from "@/presentation/router/ProtectedRoute";
import { PublicRoute } from "@/presentation/router/PublicRoute";
import { AppLayout } from "@/presentation/templates/AppLayout/AppLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/dashboard" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        lazy: async () => ({ Component: (await import("@/presentation/pages/LoginPage/LoginPage")).LoginPage }),
      },
      {
        path: "/register",
        lazy: async () => ({ Component: (await import("@/presentation/pages/RegisterPage/RegisterPage")).RegisterPage }),
      },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            path: "dashboard",
            lazy: async () => ({ Component: (await import("@/presentation/pages/DashboardPage/DashboardPage")).DashboardPage }),
          },
          {
            path: "tasks",
            lazy: async () => ({ Component: (await import("@/presentation/pages/TasksPage/TasksPage")).TasksPage }),
          },
          {
            path: "kanban",
            lazy: async () => ({ Component: (await import("@/presentation/pages/KanbanPage/KanbanPage")).KanbanPage }),
          },
          {
            path: "settings",
            lazy: async () => ({ Component: (await import("@/presentation/pages/SettingsPage/SettingsPage")).SettingsPage }),
          },
        ],
      },
    ],
  },
]);
