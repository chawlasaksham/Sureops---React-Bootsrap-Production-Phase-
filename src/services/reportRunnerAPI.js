import api from '../APIRequestService/APIService';
import { saveAs } from 'file-saver';

export const runReport = async (reportId) => {
  try {
    const response = await api.get(`/Rpt_builder2/Rpt_builder2/${reportId}`);
    return response.data;
  } catch (error) {
    console.error(`Error running report ${reportId}:`, error);
    throw error;
  }
};

export const fetchAllReports = async () => {
  try {
    const response = await api.get('/Rpt_builder2/Rpt_builder2');
    return response.data;
  } catch (error) {
    console.error("Error fetching all reports:", error);
    throw error;
  }
};

export const fetchStandardParameters = async (url) => {
    try {
      const response = await api.get(`/Rpt_builder2_lines/fetch_data_url?url=${encodeURIComponent(url)}`);
      return response.data;
    } catch (error) {
      console.error("Error while fetching standard parameters:", error);
      throw error;
    }
}

export const downloadFile = async (format, dataList, name) => {
  const url = `/rbbuilder/fileconverter/downloadFile/${format}`;
  try {
    const response = await api.post(url, dataList, {
      responseType: 'blob', // Important for handling file downloads
    });
    saveAs(response.data, `${name}.${format}`);
  } catch (error) {
    console.error('Error downloading file:', error);
    throw error;
  }
}; 