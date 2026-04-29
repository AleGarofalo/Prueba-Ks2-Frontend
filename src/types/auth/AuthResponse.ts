import { User } from "./User";

export interface AuthResponse {
  success: boolean;
  message: string;
  token?: string;
  data: {
    user: User;
  };
}
