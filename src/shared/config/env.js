const isDev = import.meta.env.DEV;
const isProd = import.meta.env.PROD;

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_URL || "http://localhost:3001",
  timeout: 15000,
  retries: 0,
};

export const ENV = {
  isDev,
  isProd,
  apiUrl: API_CONFIG.baseUrl,
};
