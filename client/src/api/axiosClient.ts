import axios, { type AxiosError } from 'axios';

export const TOKEN_STORAGE_KEY = 'cinema_token';

interface ApiErrorBody {
  message?: string;
  errors?: Array<{ field: string; message: string }>;
}

export interface NormalizedApiError extends Error {
  status?: number;
  errors?: Array<{ field: string; message: string }>;
  response?: AxiosError<ApiErrorBody>['response'];
}

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'Đã xảy ra lỗi kết nối đến máy chủ';

    const normalizedError: NormalizedApiError = new Error(message);
    normalizedError.status = error.response?.status;
    normalizedError.errors = error.response?.data?.errors;
    normalizedError.response = error.response;

    return Promise.reject(normalizedError);
  }
);

export default axiosClient;
