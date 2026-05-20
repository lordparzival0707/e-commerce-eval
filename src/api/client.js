import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Accept': 'application/json'
  },
});

apiClient.interceptors.request.use((config) => {
  const adminToken = localStorage.getItem('admin_token');
  const token = localStorage.getItem('token');
  
  if (adminToken) {
    config.headers.Authorization = `Bearer ${adminToken}`;
  } else if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});

export default apiClient;
