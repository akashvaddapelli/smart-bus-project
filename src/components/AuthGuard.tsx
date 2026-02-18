
import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import PageLoader from "@/components/PageLoader";

type AuthGuardProps = {
  children: React.ReactNode;
  requireAuth?: boolean;
};

const AuthGuard = ({ children, requireAuth = true }: AuthGuardProps) => {
  const { user, loading } = useAuth();
  const location = useLocation();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    // Only continue once the auth state has been checked
    if (!loading) {
      setIsCheckingAuth(false);
    }
  }, [loading]);

  if (isCheckingAuth) {
    return <PageLoader />;
  }

  // User is logged in but trying to access a guest-only page like login/register
  if (user && !requireAuth && location.pathname.startsWith("/auth")) {
    return <Navigate to="/" replace />;
  }

  // User is not logged in but trying to access a protected page
  if (!user && requireAuth && location.pathname !== "/auth") {
    return <Navigate to="/auth" replace state={{ from: location.pathname }} />;
  }

  // All good - either authenticated correctly or accessing appropriate pages
  return <>{children}</>;
};

export default AuthGuard;
