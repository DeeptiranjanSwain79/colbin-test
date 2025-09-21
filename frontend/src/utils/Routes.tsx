import type { JSX } from "react";
import LoginPage from "../pages/auth/Login.page";
import RegisterPage from "../pages/auth/Register.page";
import DashboradPage from "../pages/dashboard/Dashborad.page";
import HomePage from "../pages/common/Home.page";

export interface RouteType {
  path: string;
  element: JSX.Element;
}

// Common Routes
export const commonRoutes = [
  { path: "/", element: <HomePage /> },
  { path: "/dashboard", element: <DashboradPage /> },
];

// Auth Routes
export const authRoutes = [
  { path: "/register", element: <RegisterPage /> },
  { path: "/login", element: <LoginPage /> },
];
