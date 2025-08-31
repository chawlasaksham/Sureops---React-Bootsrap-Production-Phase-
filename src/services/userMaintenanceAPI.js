import apiService from '../APIRequestService/APIService';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
const API_URL = `${API_BASE_URL.replace(/\/$/, '')}api/getAllUsr`;

const getAuthHeaders = () => {
    const user = JSON.parse(localStorage.getItem('CurrentUser'));
    const token = user ? user.token : null;
    if (!token) {
        console.error("No token found");
        return {};
    }
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
    };
};

export const getUsers = async () => {
    try {
        const response = await apiService.get('api/getAllAppUser');
        return response.data;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

export const addUser = async (data) => {
    try {
        const response = await apiService.post('api/addOneAppUser', data);
        return response.data;
    } catch (error) {
        console.error('Error adding user:', error);
        throw error;
    }
};

export const updateUser = async (userId, data) => {
    try {
        const response = await apiService.put(`/updateAppUser/${userId}`, data);
        return response.data;
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
};

export const deleteUser = async (id) => {
    try {
        const response = await apiService.delete(`/deleteAppUser/${id}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
}; 