import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

/**
 * ProtectedRoute Component
 *
 * Komponen untuk melindungi route berdasarkan autentikasi dan role pengguna
 *
 * Props:
 * - children: Component yang akan di-render jika akses diizinkan
 * - allowedRoles: Array dari role yang diizinkan mengakses route ini
 *   Contoh: ["admin"], ["user"], ["admin", "user"]
 * - requireAuth: Boolean, default true. Set false untuk public route
 */
const ProtectedRoute = ({
  children,
  allowedRoles = [],
  requireAuth = true,
}) => {
  const { user, token, loading } = useAuth();
  const location = useLocation();

  // Tampilkan loading state saat mengecek autentikasi
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Cek autentikasi - redirect ke login jika belum login
  if (requireAuth && !token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Jika ada requirement role tertentu
  if (requireAuth && allowedRoles.length > 0) {
    const userRole = user?.role;

    // Cek apakah user memiliki role yang diizinkan
    const hasRequiredRole = allowedRoles.includes(userRole);

    if (!hasRequiredRole) {
      // Redirect berdasarkan role user
      if (userRole === "admin" || userRole === "administrator") {
        // Admin mencoba akses user route, redirect ke admin dashboard
        return <Navigate to="/admin" replace />;
      } else {
        // User biasa mencoba akses admin route, redirect ke home
        return <Navigate to="/" replace />;
      }
    }
  }

  // Semua validasi berhasil, render children
  return children;
};

export default ProtectedRoute;
