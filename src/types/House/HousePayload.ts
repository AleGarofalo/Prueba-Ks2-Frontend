import { HouseStatus } from "./House";

export interface HousePayload {
  address: string;
  price: number;
  status: HouseStatus;
  sellerId: number;
}
