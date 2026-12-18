import axios from "axios";
import { SITE_URL } from "./site-config";

const isServer = typeof window === "undefined";
const baseURL = isServer ? `${SITE_URL}/api` : "/api";

const api = axios.create({
  baseURL,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
