import { createBrowserRouter, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Login } from "./pages/Login";
import { Register } from "./pages/Register";
import { Dashboard } from "./pages/Dashboard";
import { Predict } from "./pages/Predict";
import { CropInfo } from "./pages/CropInfo";
import { Admin } from "./pages/Admin";
import { Chatbot } from "./pages/Chatbot";
import { History } from "./pages/History";
import { NotFound } from "./pages/NotFound";
import { useAuth } from "./contexts/AuthContext";
import { ReactNode } from "react";

// ==========================
// Private Route
// ==========================
const PrivateRoute = ({ children }: { children: ReactNode }) => {
  const { token, isLoading } = useAuth();

  if (isLoading) return <div className="p-4">Loading...</div>;

  return token ? <>{children}</> : <Navigate to="/login" />;
};

// ==========================
// Admin Route
// ==========================
const AdminRoute = ({ children }: { children: ReactNode }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div className="p-4">Loading...</div>;

  return user?.role === "admin" ? <>{children}</> : <Navigate to="/" />;
};

// ==========================
// ROUTER
// ==========================
export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // 🔥 must have Outlet inside
    children: [
      { index: true, element: <Home /> },

      // Public
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },

      // Private
      {
        path: "dashboard",
        element: (
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        ),
      },
      {
        path: "predict",
        element: (
          <PrivateRoute>
            <Predict />
          </PrivateRoute>
        ),
      },
      {
        path: "crop-info",
        element: (
          <PrivateRoute>
            <CropInfo />
          </PrivateRoute>
        ),
      },
      {
        path: "chatbot",
        element: (
          <PrivateRoute>
            <Chatbot />
          </PrivateRoute>
        ),
      },
      {
        path: "history",
        element: (
          <PrivateRoute>
            <History />
          </PrivateRoute>
        ),
      },

      // Admin
      {
        path: "admin",
        element: (
          <AdminRoute>
            <Admin />
          </AdminRoute>
        ),
      },

      { path: "*", element: <NotFound /> },
    ],
  },
]);