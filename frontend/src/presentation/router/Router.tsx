import { createBrowserRouter, Navigate } from "react-router-dom";
import { LoginPage } from "@/presentation/pages/LoginPage/LoginPage";
import { RegisterPage } from "@/presentation/pages/RegisterPage/RegisterPage";
import { ProtectedRoute } from "@/presentation/router/ProtectedRoute";
import { PublicRoute } from "@/presentation/router/PublicRoute";

import { DashboardPage } from "@/presentation/pages/DashboardPage/DashboardPage";
import { TasksPage } from "@/presentation/pages/TasksPage/TasksPage";
import { KanbanPage } from "@/presentation/pages/KanbanPage/KanbanPage";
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
        element: <LoginPage />,
      },
      {
        path: "/register",
        element: <RegisterPage />,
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
            element: <DashboardPage />,
          },
          {
            path: "tasks",
            element: <TasksPage />,
          },
          {
            path: "kanban",
            element: <KanbanPage />,
          },
        ],
      },
    ],
  },
]);
