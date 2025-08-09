import { DataProvider } from "@refinedev/core";
import axios from "axios";

const API_BASE_URL = "https://be-nestjs-crm-production.up.railway.app";

// Tạo axios instance với cấu hình mặc định
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const stagesDataProvider: DataProvider = {
  getList: async ({ resource, pagination, filters, sorters }) => {
    try {
      const { current = 1, pageSize = 10 } = pagination || {};
      
      // Xây dựng query parameters
      const params: any = {
        page: current,
        limit: pageSize,
      };

      // Xử lý filters
      if (filters) {
        filters.forEach((filter) => {
          if (filter.field === "name" && filter.value) {
            params.name = filter.value;
          }
        });
      }

      // Xử lý sorters
      if (sorters && sorters.length > 0) {
        const sorter = sorters[0];
        params.sort = sorter.field;
        params.order = sorter.order === "desc" ? "DESC" : "ASC";
      }

      const response = await axiosInstance.get(`/${resource}`, { params });

      return {
        data: response.data,
        total: response.data.length, // Nếu API trả về total riêng, hãy điều chỉnh
      };
    } catch (error) {
      console.error("Error fetching stages list:", error);
      throw error;
    }
  },

  getOne: async ({ resource, id }) => {
    try {
      const response = await axiosInstance.get(`/${resource}/${id}`);
      return {
        data: response.data,
      };
    } catch (error) {
      console.error("Error fetching stage:", error);
      throw error;
    }
  },

  create: async ({ resource, variables }) => {
    try {
      const response = await axiosInstance.post(`/${resource}`, {
        name: variables.name,
      });
      return {
        data: response.data,
      };
    } catch (error) {
      console.error("Error creating stage:", error);
      throw error;
    }
  },

  update: async ({ resource, id, variables }) => {
    try {
      const response = await axiosInstance.put(`/${resource}/${id}`, {
        name: variables.name,
      });
      return {
        data: response.data,
      };
    } catch (error) {
      console.error("Error updating stage:", error);
      throw error;
    }
  },

  deleteOne: async ({ resource, id }) => {
    try {
      await axiosInstance.delete(`/${resource}/${id}`);
      return {
        data: { id },
      };
    } catch (error) {
      console.error("Error deleting stage:", error);
      throw error;
    }
  },

  // Các phương thức khác cần thiết cho DataProvider
  getMany: async ({ resource, ids }) => {
    try {
      const promises = ids.map((id) => 
        axiosInstance.get(`/${resource}/${id}`)
      );
      const responses = await Promise.all(promises);
      return {
        data: responses.map((response) => response.data),
      };
    } catch (error) {
      console.error("Error fetching multiple stages:", error);
      throw error;
    }
  },

  getApiUrl: () => API_BASE_URL,

  custom: async ({ url, method, filters, sorters, payload, query, headers }) => {
    try {
      const axiosConfig: any = {
        url,
        method,
        headers,
        withCredentials: true,
      };

      if (method === "GET") {
        axiosConfig.params = query;
      } else {
        axiosConfig.data = payload;
      }

      const response = await axiosInstance(axiosConfig);
      return {
        data: response.data,
      };
    } catch (error) {
      console.error("Error in custom request:", error);
      throw error;
    }
  },
}; 