import { createBrowserRouter, Navigate } from "react-router-dom";
import Signup from "@/pages/Auth/Signup";
import Login from "@/pages/Auth/Login";
import ForgotPassword from "@/pages/Auth/ForgotPass";
import VerifyCode from "@/pages/Auth/Verify";
import ResetPassword from "@/pages/Auth/ResetPass";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";
import MainLayout from "@/components/layout/MainLayout";
import Projects from "@/pages/Projects/Projects";
import AddProject from "@/pages/Projects/AddProject";
import ProjectMembers from "@/pages/Projects/ProjectMembers";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/auth/login" replace />,
  },
  {
    element: <PublicRoute />,
    children: [
      { path: "/auth/signup", element: <Signup /> },
      { path: "/auth/login", element: <Login /> },
      { path: "/auth/forgot-password", element: <ForgotPassword /> },
      { path: "/auth/verify", element: <VerifyCode /> },
      { path: "/auth/reset-password", element: <ResetPassword /> },
    ],
  },
  {
    element: <PrivateRoute />,
    children: [
      {
        element: <MainLayout />,
        children: [
          {
            path: "/projects",
            element: <Projects />,
          },
          {
            path: "/add-project",
            element: <AddProject />, // This matches the 'to' in your Link
          },
          {
            path: "/projects/:id/edit",
            element: <AddProject />, // This matches the 'to' in your Link
          },
          {
            path: "/projects/:id/members",
            element: <ProjectMembers />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/auth/login" replace />,
  },
]);
