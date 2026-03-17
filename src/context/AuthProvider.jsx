import React, { createContext, useState, useContext, useEffect } from "react";
import { api } from "../services/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const token = localStorage.getItem("token");
  //   if (token) {
  //     try {
  //       const payload = JSON.parse(atob(token.split(".")[1]));
  //       setUser(payload.data);
  //     } catch (error) {
  //       localStorage.removeItem("token");
  //     }
  //   }
  //   setLoading(false);
  // }, []);

  useEffect(() => {
  const token = localStorage.getItem("token");
  const savedUser = localStorage.getItem("user");

  if (token && savedUser) {
    try {
      // 1. Directly use the user object your service already saved!
      const userData = JSON.parse(savedUser);
      
      // 2. Handle nesting (check if your service saved {data: {...}} or just {...})
      const finalUser = userData.data || userData.user || userData;
      
      setUser(finalUser);
    } catch (error) {
      console.error("Auth initialization failed:", error);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
  setLoading(false);
}, []);

  const loginAuth = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        Email: email,
        Password: password,
      });

      if (!response.error) {
        const token = response.data.token;
        localStorage.setItem("token", token);

        // Decode token to get user info
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUser(payload.data);

        return { success: true };
      } else {
        return { success: false, message: response.message };
      }
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Login failed",
      };
    }
  };

  const logoutAuth = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loginAuth,
        logoutAuth,
        loading,
        isAuthenticated: user !== null,
        isDoctor: user?.role === "doctor",
        isAdmin: user?.role === "admin",
        isPatient: user?.role === "patient",
        isReceptionist: user?.role === "receptionist",
      }}
    >
      {!loading && children}    
    </AuthContext.Provider>
  );
};
