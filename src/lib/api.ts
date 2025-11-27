import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Sleep API
export const sleepApi = {
  getLogs: () => api.get('/sleep/logs'),
  getLog: (id: string) => api.get(`/sleep/logs/${id}`),
  createLog: (data: any) => api.post('/sleep/logs', data),
  updateLog: (id: string, data: any) => api.put(`/sleep/logs/${id}`, data),
  deleteLog: (id: string) => api.delete(`/sleep/logs/${id}`),
};

// Insights API
export const insightsApi = {
  getInsights: () => api.get('/insights'),
  getTrends: () => api.get('/insights/trends'),
  getRecommendations: () => api.get('/insights/recommendations'),
};

// User API
export const userApi = {
  getProfile: () => api.get('/user/profile'),
  updateProfile: (data: any) => api.put('/user/profile', data),
  getSettings: () => api.get('/user/settings'),
  updateSettings: (data: any) => api.put('/user/settings', data),
};

export default api;

