import axios from 'axios';
import { getToken } from '../../src/utils/tokenService';

const API_BASE_URL = process.env.REACT_APP_API_URL || '';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor for token
api.interceptors.request.use((config) => {
  const token = getToken();
  console.log('[API] Current token:', token);
  console.log('[API] Making request to:', config.url);
  
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  } else {
    console.warn('No authToken found for request!');
  }
  
  return config;
}, (error) => {
  console.error('[API] Request error:', error);
  return Promise.reject(error);
});

// Response interceptor for logging
api.interceptors.response.use((response) => {
  console.log('[API] Response received:', {
    status: response.status,
    url: response.config.url,
    data: response.data
  });
  return response;
}, (error) => {
  console.error('[API] Response error:', {
    status: error.response?.status,
    url: error.config?.url,
    message: error.message,
    response: error.response?.data
  });
  return Promise.reject(error);
});

export default api; 