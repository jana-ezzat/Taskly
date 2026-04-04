import { createBrowserRouter, Navigate } from "react-router-dom";

import Signup from "@/pages/Auth/Signup";
import Login from "@/pages/Auth/Login";
import ForgotPassword from "@/pages/Auth/ForgotPass";
import ResetPassword from "@/pages/Auth/ResetPass";
import Verify from "@/pages/Auth/Verify";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/auth/signup" replace />,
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
    element: <Verify />,
  },
  {
    path: "/auth/reset-password",
    element: <ResetPassword />,
  },
  {
    path: "*",
    element: <Navigate to="/auth/signup" replace />,
  },
]);
