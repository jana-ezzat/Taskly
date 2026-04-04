import { createBrowserRouter, Navigate } from "react-router-dom";
import Signup from "@/pages/Auth/Signup";
import Login from "@/pages/Auth/Login";
import ForgotPassword from "@/pages/Auth/ForgotPass";
import VerifyCode from "@/pages/Auth/Verify";
import ResetPassword from "@/pages/Auth/ResetPass";
import PublicRoute from "./PublicRoute";
import PrivateRoute from "./PrivateRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/auth/login" replace />,
  },
  {
    path: "/auth/signup",
    element: <Signup />,
  },
  {
    path: "/auth/login",
    element: <Login />,
  },
  {
    path: "/auth/forgot-password",
    element: <ForgotPassword />,
  },
  {
    path: "/auth/verify",
    element: <VerifyCode />,
  },
  {
    path: "/auth/reset-password",
    element: <ResetPassword />,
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
        path: "/dashboard",
        element: <div className="p-8 text-2xl font-bold">Dashboard 🎉</div>,
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/auth/login" replace />,
  },
]);
