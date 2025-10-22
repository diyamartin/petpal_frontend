import axios from "axios";
// Use relative path with file extension
import { useAuth } from "../context/AuthContext.tsx";

const api = axios.create({
  // We'll assume your backend API is served from the same origin
  // under an /api prefix. If it's on a different domain,
  // you'd set baseURL here (e.g., 'http://localhost:8000/api')
  baseURL: "/api",
});

// This is a custom hook to get an authenticated API instance
export const useApi = () => {
  const { token } = useAuth();

  // Add an interceptor to inject the auth token into requests
  api.interceptors.request.use(
    (config) => {
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );

  return api;
};

// Export a base instance for use in places where hooks aren't available
// or for sign-in/sign-up requests that don't need auth.
export { api };



