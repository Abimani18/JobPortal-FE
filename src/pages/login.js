

// import React, { useContext, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import axios from "axios";

// import bg1 from "../assets/images/hero/bg3.jpg";
// import logo from "../assets/images/logo-dark.png";
// import { jobContext } from "../App";

// export default function Login() {
//   const navigate = useNavigate();
//   const { loginButton, setLoginButton } = useContext(jobContext);

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");
//   const [rememberMe, setRememberMe] = useState(false);

//   // Handle input change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError("");
//     setSuccess("");

//     try {
//       const res = await axios.post("http://localhost:3001/api/user/login", formData);

//       if (res.status === 200) {
//         const { user, token, message } = res.data;

//         // Save token & user info to localStorage if "Remember Me" is checked
//         if (rememberMe) {
//           localStorage.setItem("token", token);
//           localStorage.setItem("user", JSON.stringify(user));
//         } else {
//           sessionStorage.setItem("token", token);
//           sessionStorage.setItem("user", JSON.stringify(user));
//         }

//         setSuccess(message || "Login successful! Redirecting...");

//         // Update context state
//         setLoginButton(false);

//         // Redirect to home or profile after 1s
//         setTimeout(() => navigate("/"), 1000);
//       }
//     } catch (err) {
//       console.error(err);
//       setError(err.response?.data?.message || "Invalid credentials. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <section
//       className="bg-home d-flex align-items-center justify-content-center"
//       style={{
//         backgroundImage: `url(${bg1})`,
//         backgroundPosition: "center",
//         backgroundSize: "cover",
//         minHeight: "100vh",
//       }}
//     >
//       <div className="bg-overlay bg-linear-gradient-2"></div>
//       <div className="container">
//         <div className="row justify-content-center">
//           <div className="col-lg-5 col-md-7 col-12">
//             <div
//               className="p-4 bg-white rounded shadow-md mx-auto"
//               style={{ maxWidth: "420px" }}
//             >
//               <form onSubmit={handleSubmit}>
//                 <Link to="/">
//                   <img
//                     src={logo}
//                     className="mb-4 d-block mx-auto"
//                     alt="Logo"
//                     width="120"
//                   />
//                 </Link>

//                 <h6 className="mb-3 text-uppercase fw-semibold text-center">
//                   Please sign in
//                 </h6>

//                 {error && <div className="alert alert-danger py-2 text-center">{error}</div>}
//                 {success && <div className="alert alert-success py-2 text-center">{success}</div>}

//                 <div className="mb-3">
//                   <label className="form-label fw-semibold">Email</label>
//                   <input
//                     name="email"
//                     type="email"
//                     className="form-control"
//                     placeholder="example@website.com"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label fw-semibold">Password</label>
//                   <input
//                     name="password"
//                     type="password"
//                     className="form-control"
//                     placeholder="Password"
//                     value={formData.password}
//                     onChange={handleChange}
//                     required
//                   />
//                 </div>

//                 <div className="d-flex justify-content-between align-items-center mb-3">
//                   <div className="form-check">
//                     <input
//                       className="form-check-input"
//                       type="checkbox"
//                       id="rememberMe"
//                       checked={rememberMe}
//                       onChange={(e) => setRememberMe(e.target.checked)}
//                     />
//                     <label className="form-check-label text-muted" htmlFor="rememberMe">
//                       Remember me
//                     </label>
//                   </div>
//                   <span className="forgot-pass text-muted small">
//                     <Link to="/reset-password" className="text-muted">Forgot password?</Link>
//                   </span>
//                 </div>

//                 <button className="btn btn-primary w-100" type="submit" disabled={loading}>
//                   {loading ? "Signing in..." : "Sign in"}
//                 </button>

//                 <div className="col-12 text-center mt-3">
//                   <span>
//                     <span className="text-muted me-2 small">Don't have an account?</span>
//                     <Link to="/signup" className="text-dark fw-semibold small">Sign Up</Link>
//                   </span>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import bg1 from "../assets/images/hero/bg3.jpg";
import logo from "../assets/images/logo-dark.png";
import { jobContext } from "../App";

const API_BASE = "http://localhost:3001";

export default function Login() {
  const navigate = useNavigate();
  const { loginButton,setLoginButton, refreshProfile } = useContext(jobContext);

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await axios.post(`${API_BASE}/api/user/login`, formData);

      if (res.status === 200) {
        const { user, token, message } = res.data;

        // Clear previous tokens
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        sessionStorage.removeItem("token");
        sessionStorage.removeItem("user");

        // Save new token & user info
        if (rememberMe) {
          localStorage.setItem("token", token);
          localStorage.setItem("user", JSON.stringify(user));
        } else {
          sessionStorage.setItem("token", token);
          sessionStorage.setItem("user", JSON.stringify(user));
        }

        setSuccess(message || "Login successful! Redirecting...");

        // Update Navbar immediately
        setLoginButton(false);
      
        // await refreshProfile();

        setTimeout(() => navigate("/"), 1000);
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Invalid credentials. Try again.");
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
            <div className="p-4 bg-white rounded shadow-md mx-auto" style={{ maxWidth: "420px" }}>
              <form onSubmit={handleSubmit}>
                <Link to="/">
                  <img src={logo} className="mb-4 d-block mx-auto" alt="Logo" width="120" />
                </Link>

                <h6 className="mb-3 text-uppercase fw-semibold text-center">
                  Please sign in
                </h6>

                {error && <div className="alert alert-danger py-2 text-center">{error}</div>}
                {success && <div className="alert alert-success py-2 text-center">{success}</div>}

                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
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

                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="rememberMe"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                    />
                    <label className="form-check-label text-muted" htmlFor="rememberMe">
                      Remember me
                    </label>
                  </div>
                  <span className="forgot-pass text-muted small">
                    <Link to="/reset-password" className="text-muted">Forgot password?</Link>
                  </span>
                </div>

                <button className="btn btn-primary w-100" type="submit" disabled={loading}>
                  {loading ? "Signing in..." : "Sign in"}
                </button>

                <div className="col-12 text-center mt-3">
                  <span>
                    <span className="text-muted me-2 small">Don't have an account?</span>
                    <Link to="/signup" className="text-dark fw-semibold small">Sign Up</Link>
                  </span>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
