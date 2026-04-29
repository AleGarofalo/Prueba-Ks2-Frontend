import { House } from "./House";

export interface HouseResponse {
  success: boolean;
  message?: string;
  data: {
    house: House;
  };
}
