import axios from 'axios';

// Create axios instance
const api = axios.create({
    baseURL: 'http://localhost:5000/api',
});

// Interceptor to handle global 401 errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            localStorage.removeItem('user');
            // We can't use useNavigate here as it's not a component
            // but clearing localStorage will trigger any AuthProvider to redirect if it checks for state
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

const API_URL = 'http://localhost:5000/api/notes';

const getAuthConfig = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (!user?.token) {
        return { headers: {} };
    }
    return {
        headers: {
            Authorization: `Bearer ${user.token}`,
        },
    };
};

export const getNotes = async (params = {}) => {
    const config = getAuthConfig();
    const response = await api.get('/notes', { ...config, params });
    return response.data;
};

export const createNote = async (noteData) => {
    const config = getAuthConfig();
    const response = await api.post('/notes', noteData, config);
    return response.data;
};

export const updateNote = async (id, noteData) => {
    const config = getAuthConfig();
    const response = await api.put(`/notes/${id}`, noteData, config);
    return response.data;
};

export const deleteNote = async (id) => {
    const config = getAuthConfig();
    const response = await api.delete(`/notes/${id}`, config);
    return response.data;
};

export const toggleArchive = async (id) => {
    const config = getAuthConfig();
    const response = await api.put(`/notes/archive/${id}`, {}, config);
    return response.data;
};

export const togglePin = async (id) => {
    const config = getAuthConfig();
    const response = await api.put(`/notes/pin/${id}`, {}, config);
    return response.data;
};

export const getTags = async () => {
    const config = getAuthConfig();
    const response = await api.get('/notes/tags', config);
    return response.data;
};
