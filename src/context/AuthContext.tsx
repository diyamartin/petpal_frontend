// src/context/AuthContext.tsx

import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import api from "@/lib/api"; 
import { AxiosError } from "axios"; // Import AxiosError for better error typing

// --- USER AND CONTEXT TYPES ---

type User = {
  id: number;
  username: string;
  email: string;
  role: "user" | "owner" | "vet" | "admin";
};

type LoginData = { email: string; password: string };
type RegisterData = {
  username: string;
  email: string;
  password: string;
  f_name?: string;
  l_name?: string;
};

// src/context/AuthContext.tsx

// ... (existing imports and types)

type AuthContextValue = {
  user: User | null;
  // Login now ONLY requires email and password
  login: (data: { email: string; password: string }) => Promise<User>; // <-- CORRECTED LOGIN TYPE
  register: (data: {
    username: string;
    email: string;
    password: string;
    f_name?: string; 
    l_name?: string; 
  }) => Promise<User>;
  logout: () => void;
};

// ... (rest of the file remains the same as the corrected version you received)

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USER_STORAGE_KEY = "petpal_user_data";
const TOKEN_STORAGE_KEY = "petpal_token";

// --- AUTH PROVIDER COMPONENT ---

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      const token = localStorage.getItem(TOKEN_STORAGE_KEY);
      return raw && token ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (user) localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(user));
      else localStorage.removeItem(USER_STORAGE_KEY);
    } catch (e) {}
  }, [user]);

  // --- HELPER FUNCTION ---

  const processAuthResponse = (data: { token: string; user: any }): User => {
    const { token, user: userData } = data;

    localStorage.setItem(TOKEN_STORAGE_KEY, token);

    // Explicitly cast to User to ensure structure
    const u: User = {
      id: userData.id,
      username: userData.username,
      email: userData.email,
      role: userData.role,
    };

    setUser(u);
    toast({ title: "Signed in", description: `Welcome, ${userData.username}!` });
    return u;
  };

  // --- AUTHENTICATION FUNCTIONS ---

  const login = async ({ email, password }: LoginData): Promise<User> => {
    try {
      const response = await api.post("/auth/login", { email, password });
      return processAuthResponse(response.data);
    } catch (error: any) {
      // Use AxiosError for type safety, but fallback to generic Error handling
      const axiosError = error as AxiosError;
      const message = (axiosError.response?.data as any)?.message || "Invalid credentials. Please try again.";
      toast({ title: "Login failed", description: message });
      // Throwing the error prevents the function from attempting to return User, 
      // thus satisfying the Promise<User> return type on the failure path.
      throw new Error(message); 
    }
  };

  const register = async (userData: RegisterData): Promise<User> => {
    try {
      const response = await api.post("/auth/register", userData);
      return processAuthResponse(response.data);
    } catch (error: any) {
      const axiosError = error as AxiosError;
      const message = (axiosError.response?.data as any)?.message || "Registration failed. Username or email may already be in use.";
      toast({ title: "Registration failed", description: message });
      throw new Error(message);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_STORAGE_KEY); // Clear user data as well
    toast({ title: "Signed out", description: "You have been signed out." });
  };

  // --- CONTEXT PROVIDER ---

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};