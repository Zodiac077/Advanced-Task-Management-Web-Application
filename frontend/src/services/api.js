import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to headers
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Auth API
export const authAPI = {
  signup: (name, email, password) =>
    api.post('/auth/signup', { name, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getProfile: () =>
    api.get('/auth/profile'),
  updateProfile: (name) =>
    api.put('/auth/profile', { name })
};

// Tasks API
export const tasksAPI = {
  create: (title, description, priority, dueDate) =>
    api.post('/tasks', { title, description, priority, dueDate }),
  getAll: (status, priority, search) =>
    api.get('/tasks', { params: { status, priority, search } }),
  getById: (id) =>
    api.get(`/tasks/${id}`),
  update: (id, data) =>
    api.put(`/tasks/${id}`, data),
  delete: (id) =>
    api.delete(`/tasks/${id}`)
};

export default api;
