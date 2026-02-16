import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Token ${token}`;
        }
        console.log('Request:', config.method, config.url, config.data); // Для отладки
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle responses
api.interceptors.response.use(
    (response) => {
        console.log('Response:', response.status, response.data); // Для отладки
        return response;
    },
    (error) => {
        console.error('Response error:', error.response?.status, error.response?.data); // Для отладки
        
        if (error.response?.status === 401) {
            localStorage.removeItem('token');
            // Не перенаправляем сразу, даем возможность обработать ошибку
        }
        return Promise.reject(error);
    }
);

export const authAPI = {
    login: (credentials) => api.post('/users/login/', credentials),
    register: (userData) => api.post('/users/register/', userData),
    logout: () => api.post('/users/logout/'),
    getCurrentUser: () => api.get('/users/me/'),
};

export const surveysAPI = {
    getAll: () => api.get('/surveys/'),
    getById: (id) => api.get(`/surveys/${id}/`),
    create: (data) => api.post('/surveys/', data),
    update: (id, data) => api.put(`/surveys/${id}/`, data),
    delete: (id) => api.delete(`/surveys/${id}/`),
    submitResponse: (id, data) => api.post(`/surveys/${id}/submit_response/`, data),
    getResults: (id) => api.get(`/surveys/${id}/results/`),
};

export default api;