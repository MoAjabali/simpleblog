const isServer = typeof window === "undefined";

export const API_BASE_URL = isServer
  ? "http://" +
    process.env.INTERNAL_BACKEND_DOMAIN +
    process.env.NEXT_PUBLIC_API_URL
  : process.env.NEXT_PUBLIC_API_URL;

export const API_ENDPOINTS = {
  LOGIN: `${API_BASE_URL}/login`,
  REGISTER: `${API_BASE_URL}/register`,
  ME: `${API_BASE_URL}/me`,
  BLOGS: `${API_BASE_URL}/blogs`,
};
