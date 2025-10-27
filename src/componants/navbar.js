// import React, { useEffect, useState, useContext } from "react";
// import { useNavigate, Link, useLocation } from "react-router-dom";
// import logoWhite from "../assets/company logo/MyJob Opening.png";
// import logoDark from "../assets/company logo/Myjob Opening-dark.png";
// import logoLight from "../assets/company logo/MyJob Opening.png";
// import { LuSearch } from "../assets/icons/vander";
// import { FiUser, FiSettings, FiLock, FiLogOut, FiStar, FiClipboard } from "react-icons/fi";
// import { jobContext } from "../App";
// import axios from "axios";

// const API_BASE = "http://localhost:3001";

// export default function Navbar({ navClass, navLight }) {
//   const { favCount, profilePhoto, loginButton, setLoginButton, setProfilePhoto } = useContext(jobContext);
//   const navigate = useNavigate();
//   const location = useLocation();

//   const [isOpen, setMenu] = useState(false);
//   const [scroll, setScroll] = useState(false);
//   const [search, setSearch] = useState(false);
//   const [cartitem, setCartitem] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState(null);
//   const [manu, setManu] = useState("");

//   // ----------------------------
//   // Check token and optionally fetch profile photo
//   // ----------------------------
//   const checkLogin = async () => {
//     const token = localStorage.getItem("token") || sessionStorage.getItem("token");

//     if (!token) {
//       setLoginButton(true);
//       setProfilePhoto(null);
//       return;
//     }

//     // Token exists → show profile button immediately
//     setLoginButton(false);

//     try {
//       const res = await axios.get(`${API_BASE}/api/profile`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const photoUrl = res.data.photo?.path
//         ? `${API_BASE}${res.data.photo.path.replace(/ /g, "%20")}`
//         : null;
//       setProfilePhoto(photoUrl);
//     } catch (err) {
//       console.error("Profile fetch failed:", err);
//       // Keep loginButton false even if profile fetch fails
//       setProfilePhoto(null);
//     }
//   };

//   useEffect(() => {
//     checkLogin();

//     // Listen to login/logout from other tabs
//     const handleStorage = () => checkLogin();
//     window.addEventListener("storage", handleStorage);

//     return () => window.removeEventListener("storage", handleStorage);
//   }, []); // run only once on mount

//   // ----------------------------
//   // Update current menu
//   // ----------------------------
//   useEffect(() => {
//     const current = location.pathname.substring(location.pathname.lastIndexOf("/") + 1);
//     setManu(current);
//   }, [location.pathname]);

//   // ----------------------------
//   // Scroll & outside click
//   // ----------------------------
//   useEffect(() => {
//     const scrollHandler = () => setScroll(window.scrollY > 50);
//     const clickOutsideHandler = (e) => {
//       if (!e.target.closest(".dropdown-menu") && !e.target.closest(".dropdown-toggle")) {
//         setSearch(false);
//         setCartitem(false);
//       }
//     };

//     window.addEventListener("scroll", scrollHandler);
//     document.addEventListener("mousedown", clickOutsideHandler);

//     return () => {
//       window.removeEventListener("scroll", scrollHandler);
//       document.removeEventListener("mousedown", clickOutsideHandler);
//     };
//   }, []);

//   // ----------------------------
//   // Toggle mobile menu
//   // ----------------------------
//   const toggleMenu = () => {
//     setMenu(!isOpen);
//     const nav = document.getElementById("navigation");
//     if (nav) nav.classList.toggle("open", !isOpen);
//   };

//   // ----------------------------
//   // Navigation helper
//   // ----------------------------
//   const navigateTo = (path) => {
//     setCartitem(false);
//     navigate(path, { replace: location.pathname === path });
//   };

//   const handleDropdownClick = (menuName, e) => {
//     if (window.innerWidth <= 991) {
//       e.preventDefault();
//       setOpenDropdown(openDropdown === menuName ? null : menuName);
//     }
//   };

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     sessionStorage.removeItem("token");
//     sessionStorage.removeItem("user");
//     setLoginButton(true);
//     setProfilePhoto(null);
//     navigate("/login");
//   };

//   return (
//     <header id="topnav" className={`${scroll ? "nav-sticky" : ""} ${navClass}`}>
//       <div className="container">
//         {/* Logo */}
//         <Link className="logo" to="/">
//           {navLight ? (
//             <>
//               <span className="logo-light-mode">
//                 <img src={logoDark} className="l-dark mt-3" alt="" style={{ width: "150px" }} />
//                 <img src={logoLight} className="l-light" alt="" style={{ width: "150px" }} />
//               </span>
//               <img src={logoLight} className="logo-dark-mode" alt="" style={{ width: "150px" }} />
//             </>
//           ) : (
//             <>
//               <span className="logo-light-mode">
//                 <img src={logoWhite} className="l-dark" alt="" style={{ width: "150px" }} />
//                 <img src={logoDark} className="l-light" alt="" style={{ width: "150px" }} />
//               </span>
//               <img src={logoWhite} className="logo-dark-mode" alt="" style={{ width: "150px" }} />
//             </>
//           )}
//         </Link>

//         {/* Mobile toggle */}
//         <div className="menu-extras">
//           <div className="menu-item">
//             <Link to="#" className="navbar-toggle" onClick={toggleMenu}>
//               <div className="lines"><span></span><span></span><span></span></div>
//             </Link>
//           </div>
//         </div>

//         {/* Right side */}
//         <ul className="buy-button list-inline mb-0">
//           {/* Search */}
//           <li className="list-inline-item ps-1 mb-0">
//             <div className="dropdown">
//               <button
//                 type="button"
//                 onClick={() => setSearch(!search)}
//                 className="dropdown-toggle btn btn-sm btn-icon btn-pills btn-primary"
//               >
//                 <LuSearch className="icons" />
//               </button>
//               {search && (
//                 <div
//                   className="dropdown-menu dd-menu dropdown-menu-end bg-white rounded border-0 mt-3 show"
//                   style={{ width: "240px", right: 0, position: "absolute" }}
//                 >
//                   <form className="searchform mb-0">
//                     <input type="text" className="form-control rounded border" placeholder="Search..." />
//                   </form>
//                 </div>
//               )}
//             </div>
//           </li>

//           {/* Profile / Sign In */}
//           <li className="list-inline-item ps-1 mb-0">
//             {loginButton ? (
//               <Link to="/login" className="btn bg-white w-100">Sign In</Link>
//             ) : (
//               <div className="dropdown dropdown-primary">
//                 <button
//                   type="button"
//                   onClick={() => setCartitem(!cartitem)}
//                   className="dropdown-toggle btn btn-sm btn-icon btn-pills btn-primary"
//                   style={{ position: "relative" }}
//                 >
//                   <img
//                     src={profilePhoto || "https://static.vecteezy.com/system/resources/previews/036/280/651/large_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg"}
//                     className="img-fluid rounded-pill"
//                     alt="Profile"
//                     style={{ width: "36px", height: "36px" }}
//                   />
//                   {favCount > 0 && (
//                     <span
//                       style={{
//                         position: "absolute",
//                         top: "-6px",
//                         right: "-6px",
//                         background: "#ff4d4f",
//                         color: "#fff",
//                         fontSize: "11px",
//                         lineHeight: "18px",
//                         width: "20px",
//                         height: "20px",
//                         borderRadius: "50%",
//                         display: "flex",
//                         alignItems: "center",
//                         justifyContent: "center",
//                         boxShadow: "0 0 0 3px rgba(255,255,255,0.9)"
//                       }}
//                     >
//                       {favCount}
//                     </span>
//                   )}
//                 </button>

//                 {cartitem && (
//                   <div className="dropdown-menu dd-menu dropdown-menu-end bg-white rounded shadow border-0 mt-3 show" style={{ right: "10px" }}>
//                     <button onClick={() => navigateTo("/profile")} className="dropdown-item fw-medium fs-6">
//                       <FiUser className="fea icon-sm me-2" /> Profile
//                     </button>
//                     <button onClick={() => navigateTo("/candidate-profile-setting")} className="dropdown-item fw-medium fs-6">
//                       <FiSettings className="fea icon-sm me-2" /> Settings
//                     </button>
//                     <button onClick={() => navigateTo("/job-list-one/fav-jobs")} className="dropdown-item fw-medium fs-6 d-flex align-items-center">
//                       <FiStar className="fea icon-sm me-2" /> Saved Jobs
//                       {favCount > 0 && <span className="badge bg-primary ms-auto">{favCount}</span>}
//                     </button>
//                     <button onClick={() => navigateTo("/job-list-one/applied-jobs")} className="dropdown-item fw-medium fs-6 d-flex align-items-center">
//                       <FiClipboard className="fea icon-sm me-2" /> Applied Jobs
//                     </button>
//                     <div className="dropdown-divider border-top"></div>
//                     <button onClick={() => navigateTo("/lock-screen")} className="dropdown-item fw-medium fs-6">
//                       <FiLock className="fea icon-sm me-2" /> Lockscreen
//                     </button>
//                     <button onClick={handleLogout} className="dropdown-item fw-medium fs-6">
//                       <FiLogOut className="fea icon-sm me-2" /> Logout
//                     </button>
//                   </div>
//                 )}
//               </div>
//             )}
//           </li>
//         </ul>

//         {/* Main Navigation */}
//         <div id="navigation">
//           <ul className="navigation-menu nav-right nav-light">
//             <li className={`${["", "index", "index-two", "index-three"].includes(manu) ? "active" : ""} has-submenu parent-menu-item`}>
//               <Link to="/index">Home</Link>
//             </li>
//             <li className={`has-submenu parent-menu-item ${openDropdown === "jobs" ? "open" : ""}`}>
//               <Link to="/job-list-one" onClick={(e) => handleDropdownClick("jobs", e)}>Jobs</Link>
//             </li>
//             <li><Link to="/companies">Companies</Link></li>
//             <li><Link to="/aboutus" className="sub-menu-item">About Us</Link></li>
//             <li><Link to="/contactus" className="sub-menu-item">Contact Us</Link></li>
//           </ul>
//         </div>
//       </div>
//     </header>
//   );
// }



import React, { useEffect, useState, useContext } from "react";
import { useNavigate, Link, useLocation } from "react-router-dom";
import logoWhite from "../assets/company logo/MyJob Opening.png";
import logoDark from "../assets/company logo/Myjob Opening-dark.png";
import logoLight from "../assets/company logo/MyJob Opening.png";
import { LuSearch } from "../assets/icons/vander";
import { FiUser, FiSettings, FiLock, FiLogOut, FiStar, FiClipboard } from "react-icons/fi";
import { jobContext } from "../App";
import axios from "axios";

const API_BASE = "http://localhost:3001";

export default function Navbar({ navClass, navLight }) {
  const { profilePhoto, loginButton, setLoginButton, setProfilePhoto, favJobs } = useContext(jobContext); // ✅ include favJobs
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setMenu] = useState(false);
  const [scroll, setScroll] = useState(false);
  const [search, setSearch] = useState(false);
  const [cartitem, setCartitem] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [manu, setManu] = useState("");
  const [favCount, setFavCount] = useState(0); // reactive favorite count

  // ----------------------------
  // Check login & profile photo
  // ----------------------------
  const checkLogin = async () => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const userId = localStorage.getItem("user");

    if (!token || !userId) {
      setLoginButton(true);
      setProfilePhoto(null);
      setFavCount(0);
      return;
    }

    setLoginButton(false);

    try {
      const res = await axios.get(`${API_BASE}/api/profile`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const photoUrl = res.data.photo?.path
        ? `${API_BASE}${res.data.photo.path.replace(/ /g, "%20")}`
        : null;
      setProfilePhoto(photoUrl);
    } catch (err) {
      console.error("Profile fetch failed:", err);
      setProfilePhoto(null);
    }
  };

  useEffect(() => {
    checkLogin();
    const handleStorage = () => checkLogin();
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // ----------------------------
  // Update favorite count whenever favJobs changes
  // ----------------------------
  useEffect(() => {
    setFavCount(favJobs.length);
  }, [favJobs]);

  // ----------------------------
  // Update current menu
  // ----------------------------
  useEffect(() => {
    const current = location.pathname.substring(location.pathname.lastIndexOf("/") + 1);
    setManu(current);
  }, [location.pathname]);

  // ----------------------------
  // Scroll & outside click
  // ----------------------------
  useEffect(() => {
    const scrollHandler = () => setScroll(window.scrollY > 50);
    const clickOutsideHandler = (e) => {
      if (!e.target.closest(".dropdown-menu") && !e.target.closest(".dropdown-toggle")) {
        setSearch(false);
        setCartitem(false);
      }
    };

    window.addEventListener("scroll", scrollHandler);
    document.addEventListener("mousedown", clickOutsideHandler);

    return () => {
      window.removeEventListener("scroll", scrollHandler);
      document.removeEventListener("mousedown", clickOutsideHandler);
    };
  }, []);

  // ----------------------------
  // Toggle mobile menu
  // ----------------------------
  const toggleMenu = () => {
    setMenu(!isOpen);
    const nav = document.getElementById("navigation");
    if (nav) nav.classList.toggle("open", !isOpen);
  };

  // ----------------------------
  // Navigation helper
  // ----------------------------
  const navigateTo = (path) => {
    setCartitem(false);
    navigate(path, { replace: location.pathname === path });
  };

  const handleDropdownClick = (menuName, e) => {
    if (window.innerWidth <= 991) {
      e.preventDefault();
      setOpenDropdown(openDropdown === menuName ? null : menuName);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setLoginButton(true);
    setProfilePhoto(null);
    setFavCount(0);
    navigate("/login");
  };

  return (
    <header id="topnav" className={`${scroll ? "nav-sticky" : ""} ${navClass}`}>
      <div className="container">
        {/* Logo */}
        <Link className="logo" to="/">
          {navLight ? (
            <>
              <span className="logo-light-mode">
                <img src={logoDark} className="l-dark mt-3" alt="" style={{ width: "150px" }} />
                <img src={logoLight} className="l-light" alt="" style={{ width: "150px" }} />
              </span>
              <img src={logoLight} className="logo-dark-mode" alt="" style={{ width: "150px" }} />
            </>
          ) : (
            <>
              <span className="logo-light-mode">
                <img src={logoWhite} className="l-dark" alt="" style={{ width: "150px" }} />
                <img src={logoDark} className="l-light" alt="" style={{ width: "150px" }} />
              </span>
              <img src={logoWhite} className="logo-dark-mode" alt="" style={{ width: "150px" }} />
            </>
          )}
        </Link>

        {/* Mobile toggle */}
        <div className="menu-extras">
          <div className="menu-item">
            <Link to="#" className="navbar-toggle" onClick={toggleMenu}>
              <div className="lines"><span></span><span></span><span></span></div>
            </Link>
          </div>
        </div>

        {/* Right side */}
        <ul className="buy-button list-inline mb-0">
          {/* Search */}
          <li className="list-inline-item ps-1 mb-0">
            <div className="dropdown">
              <button
                type="button"
                onClick={() => setSearch(!search)}
                className="dropdown-toggle btn btn-sm btn-icon btn-pills btn-primary"
              >
                <LuSearch className="icons" />
              </button>
              {search && (
                <div
                  className="dropdown-menu dd-menu dropdown-menu-end bg-white rounded border-0 mt-3 show"
                  style={{ width: "240px", right: 0, position: "absolute" }}
                >
                  <form className="searchform mb-0">
                    <input type="text" className="form-control rounded border" placeholder="Search..." />
                  </form>
                </div>
              )}
            </div>
          </li>

          {/* Profile / Sign In */}
          <li className="list-inline-item ps-1 mb-0">
            {loginButton ? (
              <Link to="/login" className="btn bg-white w-100">Sign In</Link>
            ) : (
              <div className="dropdown dropdown-primary">
                <button
                  type="button"
                  onClick={() => setCartitem(!cartitem)}
                  className="dropdown-toggle btn btn-sm btn-icon btn-pills btn-primary"
                  style={{ position: "relative" }}
                >
                  <img
                    src={profilePhoto || "https://static.vecteezy.com/system/resources/previews/036/280/651/large_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg"}
                    className="img-fluid rounded-pill"
                    alt="Profile"
                    style={{ width: "36px", height: "36px" }}
                  />
                  {favCount > 0 && (
                    <span
                      style={{
                        position: "absolute",
                        top: "-6px",
                        right: "-6px",
                        background: "#ff4d4f",
                        color: "#fff",
                        fontSize: "11px",
                        lineHeight: "18px",
                        width: "20px",
                        height: "20px",
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 0 3px rgba(255,255,255,0.9)"
                      }}
                    >
                      {favCount}
                    </span>
                  )}
                </button>

                {cartitem && (
                  <div className="dropdown-menu dd-menu dropdown-menu-end bg-white rounded shadow border-0 mt-3 show" style={{ right: "10px" }}>
                    <button onClick={() => navigateTo("/profile")} className="dropdown-item fw-medium fs-6">
                      <FiUser className="fea icon-sm me-2" /> Profile
                    </button>
                    <button onClick={() => navigateTo("/candidate-profile-setting")} className="dropdown-item fw-medium fs-6">
                      <FiSettings className="fea icon-sm me-2" /> Settings
                    </button>
                    <button onClick={() => navigateTo("/job-list-one/fav-jobs")} className="dropdown-item fw-medium fs-6 d-flex align-items-center">
                      <FiStar className="fea icon-sm me-2" /> Saved Jobs
                      {favCount > 0 && <span className="badge bg-primary ms-auto">{favCount}</span>}
                    </button>
                    <button onClick={() => navigateTo("/job-list-one/applied-jobs")} className="dropdown-item fw-medium fs-6 d-flex align-items-center">
                      <FiClipboard className="fea icon-sm me-2" /> Applied Jobs
                    </button>
                    <div className="dropdown-divider border-top"></div>
                    <button onClick={() => navigateTo("/lock-screen")} className="dropdown-item fw-medium fs-6">
                      <FiLock className="fea icon-sm me-2" /> Lockscreen
                    </button>
                    <button onClick={handleLogout} className="dropdown-item fw-medium fs-6">
                      <FiLogOut className="fea icon-sm me-2" /> Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </li>
        </ul>

        {/* Main Navigation */}
        <div id="navigation">
          <ul className="navigation-menu nav-right nav-light">
            <li className={`${["", "index", "index-two", "index-three"].includes(manu) ? "active" : ""} has-submenu parent-menu-item`}>
              <Link to="/index">Home</Link>
            </li>
            <li className={`has-submenu parent-menu-item ${openDropdown === "jobs" ? "open" : ""}`}>
              <Link to="/job-list-one" onClick={(e) => handleDropdownClick("jobs", e)}>Jobs</Link>
            </li>
            <li><Link to="/companies">Companies</Link></li>
            <li><Link to="/aboutus" className="sub-menu-item">About Us</Link></li>
            <li><Link to="/contactus" className="sub-menu-item">Contact Us</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
}
