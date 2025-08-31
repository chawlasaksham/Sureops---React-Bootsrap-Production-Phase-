import apiService from '../APIRequestService/APIService';

class DashboardService {
  constructor() {
    this.getAllURL = '/get_module_id';
    this.addDataURL = '/Savedata';
    this.deleteFieldURL = '/delete_by_header_id';
    this.getByIdURL = '/get_dashboard_headerbyid';
    this.editURL = '/update_Dashbord1_Line';
    this.updateURL = '/update_Dashbord1_Lineby_id';
  }

  async getAllDash() {
    try {
      const response = await apiService.get('/get_Dashboard_header');
      if (!response || !response.data) {
        throw new Error('Unexpected API response format.');
      }
      return response.data;
    } catch (error) {
      console.error('Error fetching dashboards:', error);
      throw new Error('Failed to fetch dashboards. Please try again later.');
    }
  }

  create(data) {
    return apiService.post(this.addDataURL, data)
      .then(response => response.data)
      .catch(error => {
        console.error('Error creating dashboard:', error);
        throw error;
      });
  }

  deleteField(id) {
    return apiService.delete(`${this.deleteFieldURL}/${id}`)
      .then(response => response.data)
      .catch(error => {
        console.error('Error deleting dashboard field:', error);
        throw error;
      });
  }

  getById(id) {
    return apiService.get(`${this.getByIdURL}/${id}`)
      .then(response => response.data)
      .catch(error => {
        console.error('Error fetching dashboard by ID:', error);
        throw error;
      });
  }
  
  updateLineData(id, line) {
    return apiService.put(`${this.updateURL}/${id}`, line)
      .then(response => response.data)
      .catch(error => {
        console.error('Error updating dashboard line data:', error);
        throw error;
      });
  }

  updateDash(dashboardHeader) {
    return apiService.put('/update_dashboard_header', dashboardHeader)
      .then(response => response.data)
      .catch(error => {
        console.error('Error updating dashboard header:', error);
        throw error;
      });
  }
}

export default new DashboardService(); 