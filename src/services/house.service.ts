import { api } from "./api";
import { HousePayload } from "../types/House/HousePayload";
import { HouseResponse } from "../types/House/HouseResponse";
import { HousesResponse } from "../types/House/HousesResponse";
import { HouseStatus } from "../types/House/House";

export const houseService = {
  getAll: async (status?: HouseStatus) => {
    const response = await api.get<HousesResponse>("/houses", {
      params: status ? { status } : {},
    });

    return response.data;
  },

  getById: async (id: number) => {
    const response = await api.get<HouseResponse>(`/houses/${id}`);
    return response.data;
  },

  create: async (payload: HousePayload) => {
    const response = await api.post<HouseResponse>("/houses", payload);
    return response.data;
  },

  update: async (id: number, payload: Partial<HousePayload>) => {
    const response = await api.patch<HouseResponse>(`/houses/${id}`, payload);
    return response.data;
  },

  remove: async (id: number) => {
    const response = await api.delete(`/houses/${id}`);
    return response.data;
  },
};
