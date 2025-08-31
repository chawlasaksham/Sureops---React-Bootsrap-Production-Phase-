import api from '../APIRequestService/APIService';

const API_URL = '/Api_registery_header/Api_registery_header';

export const getAllApiEntries = async () => {
    try {
        const response = await api.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching all API entries:', error);
        throw error;
    }
};

export const createApiEntry = async (data) => {
    try {
        const response = await api.post(API_URL, data);
        return response.data;
    } catch (error) {
        console.error('Error creating API entry:', error);
        throw error;
    }
};

export const updateApiEntry = async (id, data) => {
    try {
        const response = await api.put(`${API_URL}/${id}`, data);
        return response.data;
    } catch (error) {
        console.error(`Error updating API entry with id ${id}:`, error);
        throw error;
    }
};

export const deleteApiEntry = async (id) => {
    try {
        const response = await api.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting API entry with id ${id}:`, error);
        throw error;
    }
}; 