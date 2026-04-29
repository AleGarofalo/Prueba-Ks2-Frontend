import { User } from "../user/User";

export type HouseStatus = "available" | "sold";

export interface House {
  id: number;
  address: string;
  price: number;
  status: HouseStatus;
  sellerId: number;
  seller?: User;
  createdAt?: string;
  updatedAt?: string;
}
