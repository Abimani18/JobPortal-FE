import React, { useContext } from "react";
import { jobContext } from "../App";
import Navbar from "../componants/navbar";
import { Link } from "react-router-dom";
import { FiMapPin, FiClock, FiTrash2 } from "react-icons/fi";
import bg1 from "../assets/images/hero/bg.jpg";

export default function FavJobs() {
  const { favJobs, toggleFav } = useContext(jobContext);

  return (
    <>
      {/* ✅ Navbar */}
      <Navbar navClass="defaultscroll sticky" navLight={true} />

      {/* ✅ Hero Section */}
      <section
        className="bg-half-170 d-table w-100"
        style={{ backgroundImage: `url(${bg1})`, backgroundPosition: "top" }}
      >
        <div className="bg-overlay bg-gradient-overlay"></div>
        <div className="container">
         <div className="row mt-5 justify-content-center">
                    <div className="col-12">
                        <div className="title-heading text-center">
                            <h5 className="heading fw-semibold mb-0 sub-heading text-white title-dark">Saved Jobs</h5>
                        </div>
                    </div>
                </div>

        </div>
      </section>

      {/* ✅ Saved Jobs List */}
      <section className="section">
        <div className="container">
          <div className="row">
            {favJobs.length === 0 ? (
              <div className="col-12 text-center">
                <h6 className="text-muted">No saved jobs yet.</h6>
              </div>
            ) : (
              favJobs.map((job) => (
                <div key={job._id} className="col-lg-4 col-md-6 col-12 mt-4">
                  <div className="job-box card shadow-lg border-0 p-4 rounded">
                    {/* Header */}
                    <div className="d-flex align-items-center justify-content-between">
                      <span className="badge bg-soft-primary">{job.jobtype}</span>
                      {/* ⭐ Save/Remove */}
                      <button
                        className="btn btn-sm"
                        onClick={() => toggleFav(job)}
                        style={{ border: "none", background: "transparent" }}
                      >
                        <FiTrash2
                          size={18}
                          color={favJobs.some((f) => f._id === job._id) ? "red" : "gray"}
                        />
                      </button>
                    </div>

                    {/* Job Info */}
                    <div className="mt-3">
                      <Link to={`/job-detail-one/${job._id}`} className="h5 text-dark">
                        {job.title}
                      </Link>
                      <p className="text-muted mb-0">{job.name}</p>
                      <div className="d-flex align-items-center text-muted mt-2">
                        <FiClock className="me-1" /> {job.jobtype} &nbsp; | &nbsp;
                        <FiMapPin className="me-1" /> {job.country}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-3 d-flex justify-content-between align-items-center">
                      <Link to={`/job-detail-one/${job._id}`} className="btn btn-primary btn-sm">
                        Apply Now
                      </Link>
                      <span className="text-muted small">{job.salary || "Negotiable"}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}
