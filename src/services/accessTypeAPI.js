import api from '../APIRequestService/APIService';

const API_URL = '/token/access_type/Accesstype';

export const getAllAccessTypes = async () => {
    try {
        const response = await api.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching all access types:', error);
        throw error;
    }
};

export const createAccessType = async (data) => {
    try {
        const response = await api.post(API_URL, data);
        return response.data;
    } catch (error) {
        console.error('Error creating access type:', error);
        throw error;
    }
};

export const updateAccessType = async (id, data) => {
    try {
        const response = await api.put(`${API_URL}/${id}`, data);
        return response.data;
    } catch (error) {
        console.error(`Error updating access type with id ${id}:`, error);
        throw error;
    }
};

export const deleteAccessType = async (id) => {
    try {
        const response = await api.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting access type with id ${id}:`, error);
        throw error;
    }
}; 