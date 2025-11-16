import type { PropsWithChildren } from "react";
import { useContext } from "react";
import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }: PropsWithChildren) {
  const user = localStorage.getItem("token");

  return user === null ? <Navigate to={"/login"} replace /> : children;
}
