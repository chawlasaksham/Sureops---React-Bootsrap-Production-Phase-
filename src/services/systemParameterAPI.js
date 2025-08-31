import apiService from '../APIRequestService/APIService';

/**
 * Fetches system parameters.
 * The ID is hardcoded to 1 as per the documentation.
 * @returns {Promise<Object>} - A promise that resolves to the system parameters object.
 */
export const getSystemParameters = async () => {
    try {
        const response = await apiService.get('/sysparam/getSysParams/1');
        console.log(response.data);
        return response.data;
    } catch (error) {
        console.error('Error fetching system parameters:', error);
        throw error;
    }
};

/**
 * Updates system parameters.
 * The ID is hardcoded to 1 as per the documentation.
 * @param {Object} data - The system parameters object to update.
 * @returns {Promise<Object>} - A promise that resolves to the updated system parameters object.
 */
export const updateSystemParameters = async (data) => {
    try {
        const response = await apiService.put('/sysparam/updateSysParams/1', data);
        return response.data;
    } catch (error) {
        console.error('Error updating system parameters:', error);
        throw error;
    }
}; 