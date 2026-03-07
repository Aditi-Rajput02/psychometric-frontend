import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api'
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (profileData) => api.put('/auth/profile', profileData)
};

// Assessment API
export const assessmentAPI = {
  getProgress: () => api.get('/assessment/progress'),
  updateProfile: (profileData) => api.put('/assessment/profile', profileData),
  getAssessment: (type) => api.get(`/assessment/assessment/${type}`),
  submitResult: (type, answers) => api.post(`/assessment/assessment/${type}/result`, { answers }),
  generateRecommendations: () => api.post('/assessment/generate-recommendations'),
  getResults: () => api.get('/assessment/results')
};

// Legacy API (for backward compatibility)
export const legacyAPI = {
  getTests: () => api.get('/tests'),
  getTest: (id) => api.get(`/tests/${id}`),
  submitTestResult: (testId, answers) => api.post('/results', { testId, answers }),
  getResults: () => api.get('/results')
};

export default api;
