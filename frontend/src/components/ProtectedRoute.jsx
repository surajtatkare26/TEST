import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (user === undefined) {
    return (
      <div data-testid="auth-loading" className="min-h-screen flex items-center justify-center bg-[#FAF7F1]">
        <div className="text-sm uppercase tracking-widest text-emerald-950/60">Loading…</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return children;
}
