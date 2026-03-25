import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

// Add token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authAPI = {
    login: (credentials) => api.post('/auth/login', credentials),
    register: (userData) => api.post('/auth/register', userData),
};

export const reportAPI = {
    getReports: () => api.get('/reports'),
    submitReport: (reportData) => api.post('/reports', reportData),
};

export const riskAPI = {
    getScore: (lat, lng) => api.get(`/risk/score?lat=${lat}&lng=${lng}`),
};

export const aiAPI = {
    chat: (message, location) => api.post('/ai/chat', { message, location }),
};

export default api;
