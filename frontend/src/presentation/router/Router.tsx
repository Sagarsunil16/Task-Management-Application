import { createBrowserRouter, Navigate } from "react-router-dom";
import { LoginPage } from "@/presentation/pages/LoginPage/LoginPage";
import { RegisterPage } from "@/presentation/pages/RegisterPage/RegisterPage";
import { ProtectedRoute } from "@/presentation/router/ProtectedRoute";
import { PublicRoute } from "@/presentation/router/PublicRoute";

// Dummy dashboard component for Sprint 4
const DashboardStub = () => (
  <div style={{ padding: 40, textAlign: "center" }}>
    <h1>Dashboard (Sprint 5)</h1>
    <p>You have successfully logged in!</p>
  </div>
);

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
        path: "/dashboard",
        element: <DashboardStub />,
      },
    ],
  },
]);
