import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const getDinos = async () => {
    const response = await api.get('/dinosaurs');
    return response.data;
};

export const getDino = async (id) => {
    const response = await api.get(`/dinosaurs/${id}`);
    return response.data;
};

export const createDino = async (dino) => {
    const response = await api.post('/dinosaurs', dino);
    return response.data;
};

export const bulkCreateDinos = async (dinos) => {
    const response = await api.post('/dinosaurs', dinos);
    return response.data;
};

export const updateDino = async (id, dino) => {
    const response = await api.put(`/dinosaurs/${id}`, dino);
    return response.data;
};

export const deleteDino = async (id) => {
    const response = await api.delete(`/dinosaurs/${id}`);
    return response.data;
};

export const generateDino = async () => {
    const response = await api.post('/dinosaurs/generate');
    return response.data;
};

export default api;
