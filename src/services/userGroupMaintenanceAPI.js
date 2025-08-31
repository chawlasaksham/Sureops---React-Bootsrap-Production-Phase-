import apiService from '../APIRequestService/APIService';

// NOTE: These endpoints are assumed based on the user API endpoints.
// Please verify them with your backend documentation.

export const getGroups = async () => {
    try {
        const response = await apiService.get('/api/getAllUsrGrp');
        return response.data;
    } catch (error) {
        console.error('Error fetching user groups:', error);
        throw error;
    }
};

export const addGroup = async (data) => {
    try {
        const response = await apiService.post('/api/addOneAppUserGroup', data);
        return response.data;
    } catch (error) {
        console.error('Error adding user group:', error);
        throw error;
    }
};

export const updateGroup = async (groupId, data) => {
    try {
        const response = await apiService.put(`/api/updateAppUserGroup/${groupId}`, data);
        return response.data;
    } catch (error) {
        console.error('Error updating user group:', error);
        throw error;
    }
};

export const deleteGroup = async (groupId) => {
    try {
        const response = await apiService.delete(`/api/deleteAppUserGroup/${groupId}`);
        return response.data;
    } catch (error) {
        console.error('Error deleting user group:', error);
        throw error;
    }
}; 