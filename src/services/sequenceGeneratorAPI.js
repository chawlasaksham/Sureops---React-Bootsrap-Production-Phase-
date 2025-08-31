import api from '../APIRequestService/APIService';

const API_URL = '/sureserve/sequence/seq';

export const getAllSequences = async () => {
    try {
        const response = await api.get(API_URL);
        return response.data;
    } catch (error) {
        console.error('Error fetching all sequences:', error);
        throw error;
    }
};

export const getSequenceById = async (id) => {
    try {
        const response = await api.get(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error fetching sequence with id ${id}:`, error);
        throw error;
    }
};

export const createSequence = async (data) => {
    try {
        const response = await api.post(API_URL, data);
        return response.data;
    } catch (error) {
        console.error('Error creating sequence:', error);
        throw error;
    }
};

export const updateSequence = async (id, data) => {
    try {
        const response = await api.put(`${API_URL}/${id}`, data);
        return response.data;
    } catch (error) {
        console.error(`Error updating sequence with id ${id}:`, error);
        throw error;
    }
};

export const deleteSequence = async (id) => {
    try {
        const response = await api.delete(`${API_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting sequence with id ${id}:`, error);
        throw error;
    }
}; 