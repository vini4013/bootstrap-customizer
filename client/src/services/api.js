import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

export const customizeAPI = {
  generateCustomBootstrap: (customizationConfig) => {
    return apiClient.post('/customize/generate', customizationConfig);
  },

  downloadCustomBootstrap: (customizationId) => {
    return apiClient.get(`/customize/download/${customizationId}`, {
      responseType: 'blob',
    });
    
  }
};

export default apiClient;
