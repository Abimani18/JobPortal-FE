import React, { useContext, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

import bg1 from "../assets/images/hero/bg.jpg";
import Navbar from "../componants/navbar";
import Footer from "../componants/footer";
import ScrollTop from "../componants/scrollTop";
import { jobContext } from "../App";
import { jobApi } from "../utils/axios";

export default function JobApply() {
  const { jobList } = useContext(jobContext);
  const { id } = useParams();
  const job = jobList.find((item) => item._id === id);
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    whatsapp:"",
    education:"",
    city:"",
    experience:"",
    expectedSalary:"",
    joining:"",
    jobTitle: job ? job.title : "",
    jobType: "All Jobs",
    comments: "",
    termsAccepted: false,
  });
  const [resume, setResume] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // handle input/checkbox
  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // handle file upload
  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  // submit form
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    try {
      const data = new FormData();
      Object.keys(formData).forEach((key) => {
        data.append(key, formData[key]);
      });
      data.append("resume", resume);
 const token = localStorage.getItem("token") || sessionStorage.getItem("token");
      const res = await jobApi.post(
        `/${id}/apply`,
        data,
        {
          headers: {
             "Content-Type": "multipart/form-data" ,
              Authorization: `Bearer ${token}`,
            },
        }
      );
        
      if (res.data) {
        setSuccess("✅ Application submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          whatsapp: "",
          education: "",
          city: "",
          experience: "",
          expectedSalary: "",
          joining: "",
          jobTitle: job ? job.title : "",
          jobType: job ? job.jobtype : "",
          comments: "",
          termsAccepted: false,
        });
        setResume(null);
        // Scroll to top
        window.scrollTo({ top: 0, behavior: "smooth" });
        setTimeout(() => {
          setSuccess("");
           navigate("/job-list-one")
        }, 2000);
       
      } else {
        setError(res.data.message || "Something went wrong!");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Failed to apply. Try again.");
    }
  };



  return (
    <>
      <Navbar navClass="defaultscroll sticky" navLight={true} />
      <section
        className="bg-half-170 d-table w-100"
        style={{ backgroundImage: `url(${bg1})`, backgroundPosition: "top" }}
      >
        <div className="bg-overlay bg-gradient-overlay"></div>
        <div className="container">
          <div className="row mt-5 justify-content-center">
            <div className="col-12">
              {job ? (
                <div className="title-heading text-center">
                  <img
                    src={job.image}
                    className="avatar avatar-small rounded-pill p-2 bg-white"
                    alt=""
                  />
                  <h5 className="heading fw-semibold mb-0 sub-heading text-white title-dark mt-3">
                    {job.title}
                  </h5>
                </div>
              ) : (
                <p className="text-center text-danger">Job not found</p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-7 col-md-7">
              <div className="card border-0 shadow-lg">
                <form
                  className="rounded shadow p-4"
                  onSubmit={handleFormSubmit}
                >
                  {/* ✅ Success/Error messages */}
                  {error && (
                    <div className="bg-danger text-white p-2 mb-3">{error}</div>
                  )}
                  {success && (
                    <div className="bg-success text-white p-2 mb-3" >
                      {success}
                    </div>
                  )}
                  <div className="row">
                    {/* Name */}
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Your Name <span className="text-danger">*</span>
                        </label>
                        <input
                          name="name"
                          type="text"
                          className="form-control"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="First Name "
                          required
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Your Email <span className="text-danger">*</span>
                        </label>
                        <input
                          name="email"
                          type="email"
                          className="form-control"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Your email "
                          required
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Your Phone no <span className="text-danger">*</span>
                        </label>
                        <input
                          name="phone"
                          type="text"
                          className="form-control"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Your phone no. "
                          required
                        />
                      </div>
                    </div>

                  {/* whatsapp */}
<div className="col-12">
  <div className="mb-3">
    <label className="form-label fw-semibold">
      WhatsApp Same as Mobile? <span className="text-danger">*</span>
    </label>
    <div>
      <div className="form-check form-check-inline">
        <input
          className="form-check-input"
          type="radio"
          name="whatsapp"
          value="yes"
          checked={formData.whatsapp === "yes"}
          onChange={handleChange}
          required
        />
        <label className="form-check-label">Yes</label>
      </div>
      <div className="form-check form-check-inline">
        <input
          className="form-check-input"
          type="radio"
          name="whatsapp"
          value="no"
          checked={formData.whatsapp === "no"}
          onChange={handleChange}
        />
        <label className="form-check-label">No</label>
      </div>
    </div>

    {/* ✅ Show this input only when "No" is selected */}
    {formData.whatsapp === "no" && (
      <div className="mt-2">
        <label className="form-label">WhatsApp Number</label>
        <input
          type="text"
          name="whatsappNumber"
          className="form-control"
          value={formData.whatsappNumber || ""}
          onChange={handleChange}
          placeholder="Enter WhatsApp number"
          required
        />
      </div>
    )}
  </div>
</div>



                    {/* city */}
                   <div className="col-12">
  <div className="mb-3">
    <label className="form-label fw-semibold">
      City <span className="text-danger">*</span>
    </label>
    <select
      name="city"
      className="form-select"
      value={formData.city}
      onChange={handleChange}
      required
    >
      <option value="">Select your city</option>
      <option value="Chennai">Chennai</option>
      <option value="Coimbatore">Coimbatore</option>
      <option value="Madurai">Madurai</option>
      <option value="Trichy">Trichy</option>
      <option value="Salem">Salem</option>
      <option value="Tirunelveli">Tirunelveli</option>
      <option value="Erode">Erode</option>
      <option value="Vellore">Vellore</option>
      <option value="Thanjavur">Thanjavur</option>
      <option value="Tiruppur">Tiruppur</option>
      <option value="Dindigul">Dindigul</option>
      <option value="Kanchipuram">Kanchipuram</option>
    </select>
  </div>
</div>


                    {/* education */}
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Education <span className="text-danger">*</span>
                        </label>
                        <input
                          name="education"
                          type="text"
                          className="form-control"
                          value={formData.education}
                          onChange={handleChange}
                          placeholder="Education"
                          required
                        />
                      </div>
                    </div>

                    {/* experience */}
                    <div className="col-12">
  <div className="mb-3">
    <label className="form-label fw-semibold">
      Experience <span className="text-danger">*</span>
    </label>
    <select
      name="experience"
      className="form-select"
      value={formData.experience}
      onChange={handleChange}
      required
    >
      <option value="">Select your experience</option>
      <option value="Fresher">Fresher</option>
      <option value="Less than 1 year">Less than 1 year</option>
      <option value="1+ years">1+ years</option>
      <option value="3+ years">3+ years</option>
    </select>
  </div>
</div>


                    {/* expectedSalary */}
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Expected Salary <span className="text-danger">*</span>
                        </label>
                        <input
                          name="expectedSalary"
                          type="text"
                          className="form-control"
                          value={formData.expectedSalary}
                          onChange={handleChange}
                          placeholder="Expected Salary"
                          required
                        />
                      </div>
                    </div>

                   {/* joining date */}
                   <div className="col-12">
  <div className="mb-3">
    <label className="form-label fw-semibold">
      Earliest Joining <span className="text-danger">*</span>
    </label>
    <select
      name="joining"
      className="form-select"
      value={formData.joining}
      onChange={handleChange}
      required
    >
      <option value="">Select joining period</option>
      <option value="Immediate">Immediate</option>
      <option value="7 days">7 days</option>
      <option value="15 days">15 days</option>
      <option value="30 days">30 days</option>
    </select>
  </div>
</div>


                    {/* Job Title */}
                    <div className="col-12">
                      {/* Job Title */}
                      <div className="col-12">
                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            Job Title 
                          </label>
                          {job ? (
                            <select
                              name="jobTitle"
                              className="form-control form-select"
                              value={formData.jobTitle}
                              onChange={handleChange}
                              required
                            >
                              <option value={job.title}>{job.title}</option>
                            </select>
                          ) : (
                            <input
                              name="jobTitle"
                              className="form-control"
                              value={formData.jobTitle}
                              onChange={handleChange}
                              placeholder="Title "
                              required
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Job Type */}
                    {job ? (
                      <div className="col-12">
                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            Types of jobs 
                          </label>
                          <select
                            name="jobType"
                            className="form-control form-select"
                            value={formData.jobType}
                            onChange={handleChange}
                          >
                            {/* <option>All Jobs</option> */}
                            <option>{job.jobtype}</option>
                            {/* <option>Part Time</option>
                          <option>Remote</option>
                          <option>In Office</option> */}
                          </select>
                        </div>
                      </div>
                    ) : (
                      <div className="col-12">
                        <div className="mb-3">
                          <label className="form-label fw-semibold">
                            Types of jobs 
                          </label>
                          <select
                            name="jobType"
                            className="form-control form-select"
                            value={formData.jobType}
                            onChange={handleChange}
                          >
                            <option>All Jobs</option>
                            <option>Full Time</option>
                            <option>Part Time</option>
                            <option>Remote</option>
                            <option>In Office</option>
                          </select>
                        </div>
                      </div>
                    )}

                    {/* Description */}
                    <div className="col-12">
                      <div className="mb-3">
                        <label className="form-label fw-semibold">
                          Description 
                        </label>
                        <textarea
                          name="comments"
                          rows="4"
                          className="form-control"
                          value={formData.comments}
                          onChange={handleChange}
                          placeholder="Describe the job "
                        ></textarea>
                      </div>
                    </div>

                    {/* Resume */}
                    <div className="col-12">
                      <div className="mb-3">
                        <label
                          htmlFor="formFile"
                          className="form-label fw-semibold"
                        >
                          Upload Your Cv / Resume {" "}
                          <span className="text-danger">*</span>
                        </label>
                        <input
                          className="form-control"
                          type="file"
                          id="formFile"
                          onChange={handleFileChange}
                          required
                        />
                      </div>
                    </div>

                    {/* Terms */}
                    <div className="col-12">
                      <div className="mb-3">
                        <div className="form-check">
                          <input
                            className="form-check-input"
                            type="checkbox"
                            id="flexCheckDefault"
                            name="termsAccepted"
                            checked={formData.termsAccepted}
                            onChange={handleChange}
                            required
                          />
                          <label
                            className="form-check-label"
                            htmlFor="flexCheckDefault"
                          >
                            I Accept{" "}
                            <Link to="#" className="text-primary">
                              Terms And Condition
                            </Link>
                          </label>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="row">
                    <div className="col-12">
                      <input
                        type="submit"
                        className="submitBnt btn btn-primary"
                        value="Apply Now"
                      />
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer top={true} />
      <ScrollTop />
    </>
  );
}
