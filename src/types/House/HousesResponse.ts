import { House } from "./House";

export interface HousesResponse {
  success: boolean;
  results: number;
  data: {
    houses: House[];
  };
}
