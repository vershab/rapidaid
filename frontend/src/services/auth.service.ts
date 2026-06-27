import api from "@/lib/api";
import type { AuthResponse, LoginPayload, RegisterPayload } from "@/types/User";

// TODO: Backend route POST /api/auth/login not implemented yet
export async function login(payload: LoginPayload): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/login", payload);
  return data;
}

// TODO: Backend route POST /api/auth/register not implemented yet
export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>("/auth/register", payload);
  return data;
}

// TODO: Backend route POST /api/auth/forgot-password not implemented yet
export async function forgotPassword(email: string): Promise<{ message: string }> {
  const { data } = await api.post<{ message: string }>("/auth/forgot-password", { email });
  return data;
}

// TODO: Backend route POST /api/auth/reset-password not implemented yet
export async function resetPassword(
  token: string,
  password: string
): Promise<{ message: string }> {
  const { data } = await api.post<{ message: string }>("/auth/reset-password", {
    token,
    password,
  });
  return data;
}

// TODO: Backend route POST /api/auth/logout not implemented yet
export async function logout(): Promise<void> {
  await api.post("/auth/logout");
}
