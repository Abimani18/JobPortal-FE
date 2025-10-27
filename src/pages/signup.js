// import React from "react";
// import { Link } from "react-router-dom";

// import bg1 from '../assets/images/hero/bg3.jpg'
// import logo from '../assets/images/logo-dark.png'

// export default function Signup(){
//     return(
//         <section className="bg-home d-flex align-items-center" style={{backgroundImage:`url(${bg1})`, backgroundPosition:'center'}}>
//             <div className="bg-overlay bg-linear-gradient-2"></div>
//             <div className="container">
//                 <div className="row">
//                     <div className="col-lg-4 col-md-5 col-12">
//                         <div className="p-4 bg-white rounded shadow-md mx-auto w-100" style={{maxWidth:'400px'}}>
//                             <form>
//                                 <Link to="/"><img src={logo} className="mb-4 d-block mx-auto" alt=""/></Link>
//                                 <h6 className="mb-3 text-uppercase fw-semibold">Register your account</h6>
                            
//                                 <div className="mb-3">
//                                     <label className="form-label fw-semibold">Your Name</label>
//                                     <input name="name" id="name" type="text" className="form-control" placeholder="Calvin Carlo"/>
//                                 </div>

//                                 <div className="mb-3">
//                                     <label className="form-label fw-semibold">Your Email</label>
//                                     <input name="email" id="email" type="email" className="form-control" placeholder="example@website.com"/>
//                                 </div>

//                                 <div className="mb-3">
//                                     <label className="form-label fw-semibold" htmlFor="loginpass">Password</label>
//                                     <input type="password" className="form-control" id="loginpass" placeholder="Password"/>
//                                 </div>
                            
//                                  <div className="mb-3">
//                                     <label className="form-label fw-semibold" htmlFor="loginpass">Phone</label>
//                                     <input type="text" className="form-control" id="loginpass" placeholder="Phone"/>
//                                 </div>

//                                  <div className="mb-3">
//                                     <label className="form-label fw-semibold" htmlFor="loginpass">Work Status</label>
//                                     <input type="text" className="form-control" id="loginpass" placeholder="Work Status"/>
//                                 </div>

//                                 <div className="form-check mb-3">
//                                     <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault"/>
//                                     <label className="form-label form-check-label text-muted" htmlFor="flexCheckDefault">I Accept <Link to="#" className="text-primary">Terms And Condition</Link></label>
//                                 </div>
                
//                                 <button className="btn btn-primary w-100" type="submit">Register</button>

//                                 <div className="col-12 text-center mt-3">
//                                     <span><span className="text-muted small me-2">Already have an account ? </span> <Link to="/login" className="text-dark fw-semibold small">Sign in</Link></span>
//                                 </div>
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </section>
//     )
// }


import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import bg1 from "../assets/images/hero/bg3.jpg";
import logo from "../assets/images/logo-dark.png";

export default function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    workstatus: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post("http://localhost:3001/api/user/register", formData);

      if (res.status === 200 || res.status === 201) {
        setSuccess("Registration successful! Redirecting...");
        setTimeout(() => navigate("/login"), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className="bg-home d-flex align-items-center justify-content-center"
      style={{
        backgroundImage: `url(${bg1})`,
        backgroundPosition: "center",
        backgroundSize: "cover",
        minHeight: "100vh",
      }}
    >
      <div className="bg-overlay bg-linear-gradient-2"></div>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-5 col-md-7 col-12">
            <div
              className="p-4 bg-white rounded shadow-md mx-auto"
              style={{ maxWidth: "420px" }}
            >
              <form onSubmit={handleSubmit}>
                <Link to="/">
                  <img
                    src={logo}
                    className="mb-4 d-block mx-auto"
                    alt="Logo"
                    width="120"
                  />
                </Link>

                <h6 className="mb-3 text-uppercase fw-semibold text-center">
                  Register your account
                </h6>

                {error && (
                  <div className="alert alert-danger py-2 text-center">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="alert alert-success py-2 text-center">
                    {success}
                  </div>
                )}

                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Name</label>
                  <input
                    name="name"
                    type="text"
                    className="form-control"
                    placeholder="Calvin Carlo"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Your Email</label>
                  <input
                    name="email"
                    type="email"
                    className="form-control"
                    placeholder="example@website.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Password</label>
                  <input
                    name="password"
                    type="password"
                    className="form-control"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone</label>
                  <input
                    name="phone"
                    type="text"
                    className="form-control"
                    placeholder="Phone number"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Work Status</label>
                  <select
                    name="workstatus"
                    className="form-select"
                    value={formData.workstatus}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Work Status</option>
                    <option value="fresher">Fresher</option>
                    <option value="experience">Experience</option>
                  </select>
                </div>

                <div className="form-check mb-3">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="terms"
                    required
                  />
                  <label
                    className="form-label form-check-label text-muted"
                    htmlFor="terms"
                  >
                    I Accept{" "}
                    <Link to="#" className="text-primary">
                      Terms And Conditions
                    </Link>
                  </label>
                </div>

                <button
                  className="btn btn-primary w-100"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Registering..." : "Register"}
                </button>

                <div className="text-center mt-3">
                  <span className="text-muted small me-2">
                    Already have an account?
                  </span>
                  <Link to="/login" className="text-dark fw-semibold small">
                    Sign in
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
