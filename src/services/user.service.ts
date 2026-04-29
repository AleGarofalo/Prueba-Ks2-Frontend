import { api } from "./api";
import { User } from "../types/user/User";

interface UsersResponse {
  success: boolean;
  results: number;
  data: {
    users: User[];
  };
}

interface UserResponse {
  success: boolean;
  data: {
    user: User;
  };
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  password?: string;
  isActive?: boolean;
}

export const userService = {
  getAll: async () => {
    const response = await api.get<UsersResponse>("/users");
    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<UserResponse>(`/users/${id}`);
    return response.data;
  },

  update: async (id: number, payload: UpdateUserPayload) => {
    const response = await api.patch<UserResponse>(`/users/${id}`, payload);
    return response.data;
  },

  remove: async (id: number) => {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  },
};
