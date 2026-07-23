import axios from 'axios';

// Vite exposes environment variables via import.meta.env
// The base URL is configured in the .env file at the root of the client folder
const baseURL = import.meta.env.VITE_API_BASE_URL;

export const axiosInstance = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// You can also add interceptors here if needed in the future
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);
