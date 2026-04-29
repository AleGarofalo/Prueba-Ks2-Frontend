import { api } from "./api";
import { AuthResponse } from "../types/auth/AuthResponse";
import { LoginPayload } from "../types/auth/LoginPayload";
import { RegisterPayload } from "../types/auth/RegisterPayload";

export const authService = {
  login: async (payload: LoginPayload): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>("/auth/login", payload);
    return response.data;
  },

  register: async (payload: RegisterPayload): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>("/auth/register", payload);
    return response.data;
  },
};
