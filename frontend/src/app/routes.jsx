import { PageLayout } from "../components/layout/PageLayout";
import { AccountsPage } from "../features/accounts/AccountsPage";
import { LoginPage } from "../features/auth/LoginPage";
import { RegisterPage } from "../features/auth/RegisterPage";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { NotFoundPage } from "../pages/NotFoundPage";
import { ProtectedRoute } from "./ProtectedRoute";

export const routes = [
  {
    element: <PageLayout />,
    children: [
      { path: "/login", element: <LoginPage /> },
      { path: "/register", element: <RegisterPage /> },
      {
        // Pages in this list need the user to be logged in
        element: <ProtectedRoute />,
        children: [
          { path: "/", element: <DashboardPage /> },
          { path: "/accounts", element: <AccountsPage /> },
        ],
      },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
];
