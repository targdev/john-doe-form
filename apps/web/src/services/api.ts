import axios from "axios";
import type { Customer } from "../types/customer";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";

const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export type CustomerFormData = {
  fullName: string;
  cpf: string;
  email: string;
  favoriteColor: string;
  observations?: string;
};

export type ApiResponse = {
  success: boolean;
  message?: string;
  customerId?: number;
  customers?: Customer[];
  error?: string | Record<string, string[]>;
};

const customerService = {
  async register(customerFormData: CustomerFormData): Promise<ApiResponse> {
    try {
      const { data } = await apiClient.post<ApiResponse>(
        "/customers",
        customerFormData,
      );
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data) {
        return error.response.data as ApiResponse;
      }
      return {
        success: false,
        error: "Erro ao conectar com o servidor",
      };
    }
  },

  async list(): Promise<ApiResponse> {
    try {
      const { data } = await apiClient.get<ApiResponse>("/customers");
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.data) {
        return error.response.data as ApiResponse;
      }
      return {
        success: false,
        error: "Erro ao conectar com o servidor",
      };
    }
  },
};

export default customerService;
