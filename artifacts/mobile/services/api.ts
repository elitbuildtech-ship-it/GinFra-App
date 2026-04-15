import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, { AxiosError } from "axios";

const TOKEN_KEY = "ginfra_auth_token";
const USER_KEY = "ginfra_auth_user";

function normalizeBaseUrl() {
  const explicit = process.env.EXPO_PUBLIC_API_URL;
  if (explicit) return explicit.replace(/\/$/, "");

  const domain = process.env.EXPO_PUBLIC_DOMAIN;
  if (domain) {
    const withProtocol = domain.startsWith("http") ? domain : `https://${domain}`;
    return `${withProtocol.replace(/\/$/, "")}/api`;
  }

  return "http://localhost:5000/api";
}

export const api = axios.create({
  baseURL: normalizeBaseUrl(),
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

let unauthorizedHandler: (() => void) | null = null;

export function setUnauthorizedHandler(handler: (() => void) | null) {
  unauthorizedHandler = handler;
}

api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<{ message?: string; errors?: unknown }>) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      await clearStoredAuth();
      unauthorizedHandler?.();
    }
    return Promise.reject(error);
  },
);

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  meta?: unknown;
}

export interface AuthUser {
  id: number;
  name: string;
  email: string;
  role: "admin" | "manager" | "agent";
  phone?: string | null;
}

export interface AuthPayload {
  user: AuthUser;
  token: string;
}

export async function unwrap<T>(request: Promise<{ data: ApiResponse<T> }>) {
  const response = await request;
  return response.data.data;
}

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const message = error.response?.data?.message;
    if (message) return message;
    if (error.code === "ECONNABORTED") return "The server took too long to respond.";
    if (!error.response) return "Unable to reach the API server.";
  }
  if (error instanceof Error) return error.message;
  return "Something went wrong.";
}

export async function storeAuth(payload: AuthPayload) {
  await AsyncStorage.multiSet([
    [TOKEN_KEY, payload.token],
    [USER_KEY, JSON.stringify(payload.user)],
  ]);
}

export async function getStoredAuth() {
  const [[, token], [, userJson]] = await AsyncStorage.multiGet([TOKEN_KEY, USER_KEY]);
  if (!token || !userJson) return null;
  try {
    return { token, user: JSON.parse(userJson) as AuthUser };
  } catch {
    await clearStoredAuth();
    return null;
  }
}

export async function clearStoredAuth() {
  await AsyncStorage.multiRemove([TOKEN_KEY, USER_KEY]);
}

export const authApi = {
  login: (email: string, password: string) => unwrap<AuthPayload>(api.post("/auth/login", { email, password })),
  register: (payload: { name: string; email: string; password: string; role?: AuthUser["role"]; phone?: string }) =>
    unwrap<AuthPayload>(api.post("/auth/register", payload)),
};

export const crmApi = {
  dashboardStats: () => unwrap(api.get("/dashboard/stats")),
  dashboardActivity: () => unwrap(api.get("/dashboard/activity")),
  leads: (params?: Record<string, string | number>) => unwrap(api.get("/leads", { params })),
  createLead: (payload: Record<string, unknown>) => unwrap(api.post("/leads", payload)),
  updateLead: (id: string | number, payload: Record<string, unknown>) => unwrap(api.put(`/leads/${id}`, payload)),
  deleteLead: (id: string | number) => unwrap(api.delete(`/leads/${id}`)),
  siteVisits: () => unwrap(api.get("/site-visits")),
  createSiteVisit: (payload: Record<string, unknown>) => unwrap(api.post("/site-visits", payload)),
  expenses: () => unwrap(api.get("/expenses")),
  createExpense: (payload: Record<string, unknown>) => unwrap(api.post("/expenses", payload)),
  updateExpense: (id: string | number, status: string) => unwrap(api.put(`/expenses/${id}`, { status })),
  attendance: (params?: Record<string, string | number>) => unwrap(api.get("/attendance", { params })),
  checkIn: () => unwrap(api.post("/attendance/check-in")),
  checkOut: () => unwrap(api.post("/attendance/check-out")),
  inventory: () => unwrap(api.get("/inventory")),
  createInventory: (payload: Record<string, unknown>) => unwrap(api.post("/inventory", payload)),
  clients: (params?: Record<string, string | number>) => unwrap(api.get("/clients", { params })),
  createClient: (payload: Record<string, unknown>) => unwrap(api.post("/clients", payload)),
};
