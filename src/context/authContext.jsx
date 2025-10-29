import { createContext, useContext, useState, useEffect } from "react";
import {
  login as loginService,
  register as registerService,
} from "../_services/auth";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user data from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (storedToken && storedUser) {
      setToken(storedToken);
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error("Failed to parse user data:", error);
        localStorage.removeItem("user");
        localStorage.removeItem("token");
      }
    }
    setLoading(false);
  }, []);

  const login = async (credentials) => {
    try {
      const response = await loginService(credentials);

      console.log("Login response:", response);

      // Handle berbagai format response dari backend
      // Backend bisa return: { token, user } atau { access_token, user }
      const responseData = response.data || response;
      const newToken = responseData.token || responseData.access_token;
      const userData = responseData.user;

      console.log("Extracted token:", newToken);
      console.log("Extracted user:", userData);

      if (!newToken) {
        throw new Error("Token tidak ditemukan dalam response");
      }

      if (!userData) {
        throw new Error("Data user tidak ditemukan dalam response");
      }

      // Simpan ke state
      setToken(newToken);
      setUser(userData);

      // Simpan ke localStorage
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(userData));

      console.log("Token saved to localStorage:", newToken);

      return { success: true, user: userData };
    } catch (error) {
      console.error("Login failed:", error);
      throw error;
    }
  };

  const register = async (userData) => {
    try {
      const response = await registerService(userData);

      console.log("Register response:", response);

      // Handle berbagai format response dari backend
      const responseData = response.data || response;
      const newToken = responseData.token || responseData.access_token;
      const newUser = responseData.user;

      console.log("Extracted token:", newToken);
      console.log("Extracted user:", newUser);

      if (!newToken) {
        throw new Error("Token tidak ditemukan dalam response");
      }

      if (!newUser) {
        throw new Error("Data user tidak ditemukan dalam response");
      }

      // Simpan ke state
      setToken(newToken);
      setUser(newUser);

      // Simpan ke localStorage
      localStorage.setItem("token", newToken);
      localStorage.setItem("user", JSON.stringify(newUser));

      console.log("Token saved to localStorage:", newToken);

      return { success: true, user: newUser };
    } catch (error) {
      console.error("Registration failed:", error);
      throw error;
    }
  };

  const logout = () => {
    // Clear state
    setToken(null);
    setUser(null);

    // Clear localStorage
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const isAuthenticated = () => {
    return !!token && !!user;
  };

  const isAdmin = () => {
    return user && (user.role === "admin" || user.role === "administrator");
  };

  const isUser = () => {
    return user && (user.role === "user" || user.role === "customer");
  };

  const hasRole = (role) => {
    return user && user.role === role;
  };

  const value = {
    user,
    token,
    loading,
    login,
    register,
    logout,
    isAuthenticated,
    isAdmin,
    isUser,
    hasRole,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// Custom hook untuk menggunakan AuthContext
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export default AuthContext;