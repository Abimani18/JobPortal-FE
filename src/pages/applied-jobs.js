import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../componants/navbar";
import { Link, useNavigate } from "react-router-dom";
import { FiMapPin, FiClock, FiTrash2 } from "react-icons/fi"; // added FiTrash2
import bg1 from "../assets/images/hero/bg.jpg";

export default function AppliedJobs() {
  const [allJobs, setAllJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const API_BASE_URL = "http://localhost:3001/api/job";

  const getJobs = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/login");
        return;
      }

      const res = await axios.get(`${API_BASE_URL}/applied-jobs`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setAllJobs(res.data.appliedJobs || []);
    } catch (err) {
      console.error("Error fetching applied jobs:", err);
      setError(err.response?.data?.message || "Failed to load applied jobs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getJobs();
  }, []);

  // ✅ Delete applied job
  const handleDelete = async (applicationId) => {
    if (!window.confirm("Are you sure you want to remove this application?")) return;

    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_BASE_URL}/delete-application/${applicationId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Remove from frontend state
      setAllJobs(allJobs.filter((app) => app._id !== applicationId));
    } catch (err) {
      console.error("Error deleting application:", err);
      setError(err.response?.data?.message || "Failed to delete application.");
    }
  };

  return (
    <>
      <Navbar navClass="defaultscroll sticky" navLight={true} />

      <section
        className="bg-half-170 d-table w-100"
        style={{
          backgroundImage: `url(${bg1})`,
          backgroundPosition: "top",
        }}
      >
        <div className="bg-overlay bg-gradient-overlay"></div>
        <div className="container">
          <div className="row mt-5 justify-content-center">
            <div className="col-12">
              <div className="title-heading text-center">
                <h5 className="heading fw-semibold mb-0 sub-heading text-white title-dark">
                  Applied Jobs
                </h5>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <p className="text-muted mt-3">Fetching your applied jobs...</p>
            </div>
          ) : error ? (
            <div className="alert alert-danger text-center">{error}</div>
          ) : allJobs.length === 0 ? (
            <div className="text-center py-5">
              <h6 className="text-muted">You haven’t applied to any jobs yet.</h6>
              <Link to="/job-list-one" className="btn btn-primary mt-3">
                Browse Jobs
              </Link>
            </div>
          ) : (
            <div className="row">
              {allJobs.map((application) => {
                const job = application.job;
                if (!job) return null;
                return (
                  <div key={application._id} className="col-lg-4 col-md-6 col-12 mt-4">
                    <div className="job-box card shadow-lg border-0 p-4 rounded">
                      {/* Header */}
                      <div className="d-flex justify-content-between align-items-start">
                        <span className="badge bg-soft-primary">{job.jobtype}</span>
                        <button
                          className="btn btn-sm"
                          onClick={() => handleDelete(application._id)}
                          style={{ border: "none", background: "transparent" }}
                          title="Remove application"
                        >
                          <FiTrash2 size={18} color="red" />
                        </button>
                      </div>

                      {/* Job Info */}
                      <div className="mt-3">
                        <Link
                          to={`/job-detail-one/${job._id}`}
                          className="h5 text-dark"
                        >
                          {job.title}
                        </Link>
                        <p className="text-muted mb-0">{job.company || "Company"}</p>
                        <div className="d-flex align-items-center text-muted mt-2">
                          <FiClock className="me-1" /> {job.jobtype} &nbsp; | &nbsp;
                          <FiMapPin className="me-1" /> {job.country || "Location"}
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="mt-3 d-flex justify-content-between align-items-center">
                        <Link
                          to={`/job-detail-one/${job._id}`}
                          className="btn btn-primary btn-sm"
                        >
                          View Details
                        </Link>
                        <span className="text-muted small">{job.salary || "Negotiable"}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
