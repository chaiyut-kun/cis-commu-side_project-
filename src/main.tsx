import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import Login from "./pages/Login.tsx";
import Class from "./pages/Class.tsx";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router-dom";
import Feed from "./pages/Feed.tsx";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile.tsx";
import { SideMenuProvider } from "./contexts/SideMenu";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/class",
    element: (
      <ProtectedRoute>
        <SideMenuProvider>
          <Class />
        </SideMenuProvider>
      </ProtectedRoute>
    ),
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        <SideMenuProvider>
          <Profile />
        </SideMenuProvider>
      </ProtectedRoute>
    ),
  },
  {
    path: "/feed",
    element: (
      <ProtectedRoute>
        <SideMenuProvider>
          <Feed />
        </SideMenuProvider>
      </ProtectedRoute>
    ),
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "*",
    element: <div>404 Not Found</div>,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
