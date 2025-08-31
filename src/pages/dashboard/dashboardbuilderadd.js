import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { Badge } from "reactstrap";
import DashboardService from "../../services/DashboardService";

const DashboardbuilderAdd = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      dashboard_name: "",
      description: "",
      secuirity_profile: "",
      add_to_home: true,
      dashbord1_Line: [
        {
          model: JSON.stringify({
            dashboard: [], // Start with an empty dashboard layout
          }),
        },
      ],
    },
  });

  const onSubmit = (data) => {
    DashboardService.create(data)
      .then(() => {
        toast.success("Dashboard Added successfully");
        navigate("/admin/dashboard-new-all");
      })
      .catch((error) => {
        console.error(error);
        toast.error("Error while adding dashboard");
      });
  };
  
  return (
    <div className="container">
      <h4 style={{ fontWeight: 300, display: "inline" }}>
        <b>Define Dashboard</b>
      </h4>
      <Badge
        color="info"
        style={{ display: "inline", marginLeft: 10 }}
      >
        ADD MODE
      </Badge>
      <hr />
      <br />

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="row">
          <div className="col-md-6 col-sm-12">
            <label htmlFor="dashboard_name">Dashboard Name</label>
            <input
              id="dashboard_name"
              type="text"
              {...register("dashboard_name", { required: true })}
              className="form-control"
              placeholder="Enter dashboard name"
            />
            {errors.dashboard_name && (
              <p className="text-danger">This field is required.</p>
            )}
          </div>

          <div className="col-md-6 col-sm-12">
            <label htmlFor="secuirity_profile">Security Profile</label>
            <input
              id="secuirity_profile"
              type="text"
              {...register("secuirity_profile", { required: true })}
              className="form-control"
              placeholder="Enter security profile"
            />
            {errors.secuirity_profile && (
              <p className="text-danger">This field is required.</p>
            )}
          </div>

          <div className="col-md-6 col-sm-12">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              {...register("description", { required: true })}
              className="form-control"
              placeholder="Enter description"
            />
            {errors.description && (
              <p className="text-danger">This field is required.</p>
            )}
          </div>

          <div className="col-md-6 col-sm-12">
            <label htmlFor="add_to_home" style={{ marginTop: "1rem" }}>
              Add to Dashboard
            </label>
            <input
              type="checkbox"
              {...register("add_to_home")}
              className="form-check-input"
              style={{ marginTop: "3rem", marginLeft: "-8rem" }}
            />
          </div>
        </div>
        <br />

        <div className="d-flex justify-content-end gap-2">
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => navigate("/admin/dashboard-new-all")}
          >
            Back
          </button>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default DashboardbuilderAdd;
