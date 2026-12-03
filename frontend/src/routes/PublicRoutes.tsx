import { useAuthStore } from "../stores/useAuthStore";
import { Navigate, Outlet } from "react-router-dom";

export const PublicRoutes = () => {
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    return !isAuthenticated ? <Outlet /> : <Navigate to="/" replace />;
}