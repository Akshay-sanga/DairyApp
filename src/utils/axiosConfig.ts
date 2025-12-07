// axiosConfig.js
import axios from 'axios';
import { getData } from './storage';

const api = axios.create({
  // baseURL: 'https://vehicle-inspection-nine.vercel.app/api',
  // baseURL: 'http://192.168.31.135:3000/api/',
  baseURL : "https://dairy.productionhouse.store/api/",
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(async config => {
  // Token handling
  const token = getData('token');
  console.log('token here', token);
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }

  // Multipart data handling
  if (
    config.data instanceof FormData ||
    (config.headers && config.headers['Content-Type'] === 'multipart/form-data')
  ) {
    // If the request has FormData, set the Content-Type if not already set
    if (
      !config.headers['Content-Type'] ||
      config.headers['Content-Type'] !== 'multipart/form-data'
    ) {
      config.headers['Content-Type'] = 'multipart/form-data';
    }
  }

  return config;
});

export default api;
