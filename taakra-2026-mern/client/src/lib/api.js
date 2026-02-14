import axios from "axios";

export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export function createApi(getToken, onAuthFail) {
  const api = axios.create({
    baseURL: API_BASE,
    withCredentials: true
  });

  api.interceptors.request.use((config) => {
    const token = getToken?.();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  });

  api.interceptors.response.use(
    (r) => r,
    async (err) => {
      const status = err?.response?.status;
      if (status === 401 && onAuthFail) onAuthFail();
      return Promise.reject(err);
    }
  );

  return api;
}
