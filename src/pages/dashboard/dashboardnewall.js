import React, { useState, useEffect } from "react";
import {
  Button,
  Modal,
  Table,
  Spinner,
} from "react-bootstrap";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import * as XLSX from "xlsx";
import { toast } from "react-toastify";
import ConfirmDialog from "../../components/ConfirmDialog";
import DashboardService from "../../services/DashboardService";

const DashboardNewAll = () => {
  const { t } = useTranslation();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchAllDashboards();
  }, []);

  const fetchAllDashboards = async () => {
    try {
      setLoading(true);
      const dashboards = await DashboardService.getAllDash();
      setData(Array.isArray(dashboards) ? dashboards : []);
      toast.success("Dashboards fetched successfully.");
    } catch (error) {
      console.error('Error fetching dashboards:', error);
      toast.error('Failed to fetch dashboards.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    navigate("/admin/dashboard-builder-add");
  }

  const handleDeleteClick = (row) => {
    setSelectedRow(row);
    setShowConfirmModal(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await DashboardService.deleteField(selectedRow.id);
      setData((prevData) => prevData.filter((dashboard) => dashboard.id !== selectedRow.id));
      toast.success("Dashboard deleted successfully!");
    } catch (error) {
      console.error("Error deleting dashboard:", error);
      toast.error("Failed to delete dashboard. Please try again.");
    } finally {
        setShowConfirmModal(false);
    }
  };

  const handleRunner = () => {
    navigate("/admin/dashboard-runner-all");
  }

  const handleEditClick = (dashboard) => {
    navigate(`/admin/edit-form-new-dash/${dashboard.id}`, { state: { dashboard } });
  }

  const handleExport = () => {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    XLSX.writeFile(workbook, "exported_data.xlsx");
  }

  const handleSetUp = (id) => {
    navigate(`/admin/edit-new-dash/${id}`);
  }

  return (
    <div className="dg-wrapper">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>{t("Dashboard Builder")}</h3>
        <div>
          <Button variant="primary" onClick={handleRunner}>
            <i className="bi bi-grid"></i> {t("Dashboard_runner")}
          </Button>
          <Button
            variant="outline-secondary"
            className="mx-2"
            onClick={handleExport}
          >
            <i className="bi bi-file-earmark-excel"></i> {t("EXPORT_XLSX")}
          </Button>
          <Button variant="primary" onClick={handleAddClick} style={{ marginRight: '24px' }}>
            <i className="bi bi-plus"></i> {t("ADD")}
          </Button>
        </div>
      </div>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>{t("GO TO")}</th>
            <th>{t("DASHBOARD NAME")}</th>
            <th>{t("DESCRIPTION")}</th>
            <th>{t("SECURITY PROFILE")}</th>
            <th>{t("ADD TO HOME")}</th>
            <th>{t("ACTION")}</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="6" className="text-center">
                <Spinner animation="border" /> Loading...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan="6" className="text-center">No dashboards available.</td>
            </tr>
          ) : (
            data.map((dashboard) => (
              <tr key={dashboard.id}>
                <td>
                  <span
                    className="badge bg-info text-dark"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleSetUp(dashboard.id)}
                  >
                    {t("SET UP")}
                  </span>
                </td>
                <td>{dashboard.dashboard_name}</td>
                <td>{dashboard.description}</td>
                <td>{dashboard.secuirity_profile}</td>
                <td>{dashboard.add_to_home ? "Yes" : "No"}</td>
                <td>
                  <i
                    className="bi bi-trash text-danger"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleDeleteClick(dashboard)}
                  ></i>
                  <i
                    className="bi bi-pencil text-primary mx-2"
                    style={{ cursor: "pointer" }}
                    onClick={() => handleEditClick(dashboard)}
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
      
      <ConfirmDialog
        show={showConfirmModal}
        onHide={() => setShowConfirmModal(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Dashboard"
        message={`Are you sure you want to delete "${selectedRow?.dashboard_name || 'this dashboard'}"? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </div>
  );
};

export default DashboardNewAll;
