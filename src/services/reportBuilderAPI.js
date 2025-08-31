import api from '../APIRequestService/APIService';

const BASE_URL = '/Rpt_builder2/Rpt_builder2';

export const addSQLReport = async (formData) => {
    try {
      const response = await api.post(BASE_URL, formData);
      return response.data;
    } catch (error) {
      console.error("Error adding SQL report:", error);
      throw error;
    }
};

export const updateSQLReport = async (id, formData) => {
    try {
      const response = await api.put(`${BASE_URL}/${id}`, formData);
      return response.data;
    } catch (error) {
      console.error(`Error updating SQL report with id ${id}:`, error);
      throw error;
    }
};

export const deleteSQLReport = async (id) => {
    if (!id) throw new Error("ID is required for deletion.");
    try {
        const response = await api.delete(`${BASE_URL}/${id}`);
        return response.data;
    } catch (error) {
        console.error(`Error deleting SQL report with id ${id}:`, error);
        throw error;
    }
}; 