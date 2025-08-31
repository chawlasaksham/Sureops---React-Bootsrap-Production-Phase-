import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardService from '../../services/DashboardService';
import { Badge } from "reactstrap";

const EditFormNewDash = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [header, setHeader] = useState({
    dashboard_name: '',
    secuirity_profile: '',
    description: '',
    add_to_home: false,
  });

  useEffect(() => {
    if (location.state?.dashboard) {
      setHeader(location.state.dashboard);
    } else if (id) {
      DashboardService.getById(id)
        .then(data => setHeader(data))
        .catch(err => {
          console.error("Error fetching dashboard by ID:", err);
          toast.error('Failed to fetch dashboard data.');
        });
    }
  }, [id, location.state]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setHeader(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const update = async () => {
    try {
      await DashboardService.updateDash(header);
      toast.success('Dashboard updated successfully');
      navigate('/admin/dashboard-new-all');
    } catch (error) {
      console.error("Error updating dashboard:", error);
      toast.error('Failed to update the dashboard.');
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    update();
  };

  return (
    <div className="container">
      <h4 style={{ fontWeight: 300, display: 'inline' }}><b>Dashboard</b></h4>
      <Badge color="info" style={{ display: "inline", marginLeft: 10 }}>
        EDIT MODE
      </Badge>
      <hr /><br />

      <form onSubmit={onSubmit}>
        <div className="row">
          <div className="col-md-6 col-sm-12">
            <label htmlFor="dashboard_name">Dashboard Name</label>
            <input
              id="dashboard_name"
              type="text"
              name="dashboard_name"
              value={header.dashboard_name || ''}
              onChange={handleInputChange}
              placeholder="Enter Dashboard Name"
              className="form-control"
            />
          </div>
          <div className="col-md-6 col-sm-12">
            <label htmlFor="secuirity_profile">Security Profile</label>
            <input
              id="secuirity_profile"
              type="text"
              name="secuirity_profile"
              value={header.secuirity_profile || ''}
              onChange={handleInputChange}
              placeholder="Enter Security Profile"
              className="form-control"
            />
          </div>
          <div className="col-md-6 col-sm-12">
            <label htmlFor="description">Description</label>
            <textarea
              cols="10"
              rows="2"
              name="description"
              value={header.description || ''}
              onChange={handleInputChange}
              placeholder="Enter Description"
              className="form-control"
            />
          </div>
          <div className="col-md-6 col-sm-12">
            <label htmlFor="add_to_home" style={{ marginTop: "1rem" }}>Add to Dashboard</label>
            <input
              type="checkbox"
              name="add_to_home"
              checked={header.add_to_home || false}
              onChange={handleInputChange}
              className="form-check-input"
              style={{ marginTop: "3rem", marginLeft: "-8rem" }}
            />
          </div>
        </div>
        <br />
        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/admin/dashboard-new-all')}>BACK</button>
          <button type="submit" className="btn btn-primary">Update</button>
        </div>
      </form>
    </div>
  );
};

export default EditFormNewDash;
