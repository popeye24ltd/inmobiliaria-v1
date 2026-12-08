import axios from 'axios';

export const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5001/residencia-pay/us-central1/api',
  headers: {
    'Content-Type': 'application/json',
  },
});
