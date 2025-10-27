


// import React, { createContext, useEffect, useState } from "react";
// import { Route, Routes } from "react-router-dom";
// import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
// import "./assets/scss/style.scss";
// import "./assets/css/materialdesignicons.min.css";
// import axios from "axios";

// import Index from "./pages";
// import IndexTwo from "./pages/index-two";
// import IndexThree from "./pages/index-three";
// import JobCategories from "./pages/job-categories";
// import JobGridOne from "./pages/job-grid-one";
// import JobGridTwo from "./pages/job-grid-two";
// import JobGridThree from "./pages/job-grid-three";
// import JobGridFour from "./pages/job-grid-four";
// import JobListOne from "./pages/job-list-one";
// import JobListTwo from "./pages/job-list-two";
// import JobApply from "./pages/job-apply";
// import JobDetailThree from "./pages/job-detail-three";
// import JobDetailTwo from "./pages/job-detail-two";
// import JobDetailOne from "./pages/job-detail-one";
// import Employers from "./pages/companies";
// import EmployerProfile from "./pages/company-profile";
// import CompanyProfile from "./pages/company-profile";
// import AboutUs from "./pages/aboutus";
// import Services from "./pages/services";
// import Pricing from "./pages/pricing";
// import HelpcenterOverview from "./pages/helpcenter-overview";
// import HelpcenterFaq from "./pages/helpcenter-faqs";
// import HelpcenterGuides from "./pages/helpcenter-guides";
// import HelpcenterSupport from "./pages/helpcenter-support";
// import Blogs from "./pages/blogs";
// import BlogSidebar from "./pages/blog-sidebar";
// import BlogDetail from "./pages/blog-detail";
// import Login from "./pages/login";
// import Signup from "./pages/signup";
// import ResetPassword from "./pages/reset-password";
// import LockScreen from "./pages/lock-screen";
// import Terms from "./pages/terms";
// import Privacy from "./pages/privacy";
// import ContactUs from "./pages/contactus";
// import Error from "./pages/error";
// import Comingsoom from "./pages/comingsoon";
// import Maintenance from "./pages/maintenance";
// import FavJobs from "./pages/fav-jobs";
// import ProfilePage from "./pages/ProfilePage";
// import AppliedJobs from "./pages/applied-jobs";

// // -------------------
// // Create Context
// // -------------------
// export const jobContext = createContext();

// function App() {
//   const API_BASE = "http://localhost:3001";

//   const [jobList, setJobList] = useState([]);
//   const [loginButton, setLoginButton] = useState(true);
//   const [profilePhoto, setProfilePhoto] = useState(null);

//   // -------------------
//   // Load job list
//   // -------------------
//   const fetchData = async () => {
//     try {
//       const res = await axios.get("http://localhost:3333/api/job/allJobs");
//       setJobList(res.data.jobs);
//     } catch (error) {
//       console.log(error.message);
//     }
//   };
//   useEffect(() => {
//     fetchData();
//   }, []);

//   // -------------------
//   // FAV JOBS MANAGEMENT
//   // -------------------
//   const [favJobs, setFavJobs] = useState(() => {
//     try {
//       const saved = localStorage.getItem("favJobs");
//       return saved ? JSON.parse(saved) : [];
//     } catch {
//       return [];
//     }
//   });

//   useEffect(() => {
//     localStorage.setItem("favJobs", JSON.stringify(favJobs));
//   }, [favJobs]);

//   const jobId = (job) => job?._id ?? job?.id;

//   const addFav = (job) => {
//     const id = jobId(job);
//     setFavJobs((prev) => (prev.some((p) => jobId(p) === id) ? prev : [job, ...prev]));
//   };

//   const removeFav = (job) => {
//     const id = jobId(job);
//     setFavJobs((prev) => prev.filter((p) => jobId(p) !== id));
//   };

//   const toggleFav = (job) => {
//     const id = jobId(job);
//     if (favJobs.some((p) => jobId(p) === id)) removeFav(job);
//     else addFav(job);
//   };

//   const favCount = favJobs.length;

//   // -------------------
//   // REFRESH PROFILE & LOGIN STATUS
//   // -------------------
//   const refreshProfile = async () => {
//     const token = localStorage.getItem("token") || sessionStorage.getItem("token");
//     if (!token) {
//       setLoginButton(true);
//       setProfilePhoto(null);
//       return;
//     }

//     try {
//       const res = await axios.get(`${API_BASE}/api/profile`, {
//         headers: { Authorization: `Bearer ${token}` },
//       });
//       const photoUrl = res.data.photo?.path
//         ? `${API_BASE}${res.data.photo.path.replace(/ /g, "%20")}`
//         : null;
//       setProfilePhoto(photoUrl);
//       setLoginButton(false);
//     } catch (err) {
//       console.error(err);
//       setLoginButton(true);
//       setProfilePhoto(null);
//     }
//   };

//   // Run once on mount to set login state if token exists
//   useEffect(() => {
//     refreshProfile();
//   }, []);

//   // -------------------
//   // Provide context
//   // -------------------
//   return (
//     <jobContext.Provider
//       value={{
//         jobList,
//         setJobList,
//         favJobs,
//         addFav,
//         removeFav,
//         toggleFav,
//         favCount,
//         loginButton,
//         setLoginButton,
//         profilePhoto,
//         setProfilePhoto,
//         refreshProfile, // <- important for login page to update Navbar
//       }}
//     >
//       <Routes>
//         <Route path="/" element={<Index />} />
//         <Route path="/index" element={<Index />} />
//         <Route path="/index-two" element={<IndexTwo />} />
//         <Route path="/index-three" element={<IndexThree />} />
//         <Route path="/job-categories" element={<JobCategories />} />
//         <Route path="/job-grid-one" element={<JobGridOne />} />
//         <Route path="/job-grid-two" element={<JobGridTwo />} />
//         <Route path="/job-grid-three" element={<JobGridThree />} />
//         <Route path="/job-grid-four" element={<JobGridFour />} />
//         <Route path="/job-list-one" element={<JobListOne />} />
//         <Route path="/job-list-one/fav-jobs" element={<FavJobs />} />
//         <Route path="/job-list-one/applied-jobs" element={<AppliedJobs />} />
//         <Route path="/job-list-Two" element={<JobListTwo />} />
//         <Route path="/job-apply/:id" element={<JobApply />} />
//         <Route path="/job-detail-three" element={<JobDetailThree />} />
//         <Route path="/job-detail-three/:id" element={<JobDetailThree />} />
//         <Route path="/job-detail-two" element={<JobDetailTwo />} />
//         <Route path="/job-detail-two/:id" element={<JobDetailTwo />} />
//         <Route path="/job-detail-one" element={<JobDetailOne />} />
//         <Route path="/job-detail-one/:id" element={<JobDetailOne />} />
//         <Route path="/companies" element={<Employers />} />
//         <Route path="/employer-profile" element={<EmployerProfile />} />
//         <Route path="/company-profile/:id" element={<CompanyProfile />} />
//         <Route path="/aboutus" element={<AboutUs />} />
//         <Route path="/services" element={<Services />} />
//         <Route path="/pricing" element={<Pricing />} />
//         <Route path="/helpcenter-overview" element={<HelpcenterOverview />} />
//         <Route path="/helpcenter-faqs" element={<HelpcenterFaq />} />
//         <Route path="/helpcenter-guides" element={<HelpcenterGuides />} />
//         <Route path="/helpcenter-support" element={<HelpcenterSupport />} />
//         <Route path="/blogs" element={<Blogs />} />
//         <Route path="/blog-sidebar" element={<BlogSidebar />} />
//         <Route path="/blog-detail" element={<BlogDetail />} />
//         <Route path="/blog-detail/:id" element={<BlogDetail />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/reset-password" element={<ResetPassword />} />
//         <Route path="/lock-screen" element={<LockScreen />} />
//         <Route path="/terms" element={<Terms />} />
//         <Route path="/privacy" element={<Privacy />} />
//         <Route path="/contactus" element={<ContactUs />} />
//         <Route path="*" element={<Error />} />
//         <Route path="/comingsoon" element={<Comingsoom />} />
//         <Route path="/maintenance" element={<Maintenance />} />
//         <Route path="/profile" element={<ProfilePage />} />
//       </Routes>
//     </jobContext.Provider>
//   );
// }

// export default App;

import React, { createContext, useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "./assets/scss/style.scss";
import "./assets/css/materialdesignicons.min.css";
import axios from "axios";

// Pages
import Index from "./pages";
import IndexTwo from "./pages/index-two";
import IndexThree from "./pages/index-three";
import JobCategories from "./pages/job-categories";
import JobGridOne from "./pages/job-grid-one";
import JobGridTwo from "./pages/job-grid-two";
import JobGridThree from "./pages/job-grid-three";
import JobGridFour from "./pages/job-grid-four";
import JobListOne from "./pages/job-list-one";
import FavJobs from "./pages/fav-jobs";
import AppliedJobs from "./pages/applied-jobs";
import JobListTwo from "./pages/job-list-two";
import JobApply from "./pages/job-apply";
import JobDetailThree from "./pages/job-detail-three";
import JobDetailTwo from "./pages/job-detail-two";
import JobDetailOne from "./pages/job-detail-one";
import Employers from "./pages/companies";
import EmployerProfile from "./pages/company-profile";
import AboutUs from "./pages/aboutus";
import Services from "./pages/services";
import Pricing from "./pages/pricing";
import HelpcenterOverview from "./pages/helpcenter-overview";
import HelpcenterFaq from "./pages/helpcenter-faqs";
import HelpcenterGuides from "./pages/helpcenter-guides";
import HelpcenterSupport from "./pages/helpcenter-support";
import Blogs from "./pages/blogs";
import BlogSidebar from "./pages/blog-sidebar";
import BlogDetail from "./pages/blog-detail";
import Login from "./pages/login";
import Signup from "./pages/signup";
import ResetPassword from "./pages/reset-password";
import LockScreen from "./pages/lock-screen";
import Terms from "./pages/terms";
import Privacy from "./pages/privacy";
import ContactUs from "./pages/contactus";
import Error from "./pages/error";
import Comingsoom from "./pages/comingsoon";
import Maintenance from "./pages/maintenance";
import ProfilePage from "./pages/ProfilePage";
import CompanyProfile from "./pages/company-profile";

// --------------------
// Create Context
// --------------------
export const jobContext = createContext();

function App() {
  const [jobList, setJobList] = useState([]);
  const [loginButton, setLoginButton] = useState(true);
  const [profilePhoto, setProfilePhoto] = useState(null);

  // --------------------
  // Load job list
  // --------------------
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:3333/api/job/allJobs");
      setJobList(res.data.jobs);
    } catch (error) {
      console.log(error.message);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  // --------------------
  // Favorites per user
  // --------------------
  const [favJobs, setFavJobs] = useState([]);

  const loadFavs = (userId) => {
    if (!userId) return setFavJobs([]);
    const saved = JSON.parse(localStorage.getItem(`favJobs_${userId}`)) || [];
    setFavJobs(saved);
  };

  const jobId = (job) => job?._id ?? job?.id;

  const addFav = (job) => {
    const id = jobId(job);
    setFavJobs((prev) => {
      if (prev.some((p) => jobId(p) === id)) return prev;
      const updated = [job, ...prev];
      localStorage.setItem(`favJobs_${localStorage.getItem("user")}`, JSON.stringify(updated));
      return updated;
    });
  };

  const removeFav = (job) => {
    const id = jobId(job);
    setFavJobs((prev) => {
      const updated = prev.filter((p) => jobId(p) !== id);
      localStorage.setItem(`favJobs_${localStorage.getItem("user")}`, JSON.stringify(updated));
      return updated;
    });
  };

  const toggleFav = (job) => {
    const id = jobId(job);
    if (favJobs.some((p) => jobId(p) === id)) removeFav(job);
    else addFav(job);
  };

  const favCount = favJobs.length;

  // --------------------
  // On login: load user favorites
  // --------------------
  useEffect(() => {
    const userId = localStorage.getItem("user");
    if (userId) loadFavs(userId);
  }, [loginButton]); // reload when loginButton changes

  return (
    <jobContext.Provider
      value={{
        jobList,
        setJobList,
        favJobs,
        addFav,
        removeFav,
        toggleFav,
        favCount,
        loginButton,
        setLoginButton,
        profilePhoto,
        setProfilePhoto,
        loadFavs,
      }}
    >
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/index" element={<Index />} />
        <Route path="/index-two" element={<IndexTwo />} />
        <Route path="/index-three" element={<IndexThree />} />
        <Route path="/job-categories" element={<JobCategories />} />
        <Route path="/job-grid-one" element={<JobGridOne />} />
        <Route path="/job-grid-two" element={<JobGridTwo />} />
        <Route path="/job-grid-three" element={<JobGridThree />} />
        <Route path="/job-grid-four" element={<JobGridFour />} />
        <Route path="/job-list-one" element={<JobListOne />} />
        <Route path="/job-list-one/fav-jobs" element={<FavJobs />} />
        <Route path="/job-list-one/applied-jobs" element={<AppliedJobs />} />
        <Route path="/job-list-two" element={<JobListTwo />} />
        <Route path="/job-apply/:id" element={<JobApply />} />
        <Route path="/job-detail-three" element={<JobDetailThree />} />
        <Route path="/job-detail-three/:id" element={<JobDetailThree />} />
        <Route path="/job-detail-two" element={<JobDetailTwo />} />
        <Route path="/job-detail-two/:id" element={<JobDetailTwo />} />
        <Route path="/job-detail-one" element={<JobDetailOne />} />
        <Route path="/job-detail-one/:id" element={<JobDetailOne />} />
        <Route path="/companies" element={<Employers />} />
        <Route path="/employer-profile" element={<EmployerProfile />} />
        <Route path="/company-profile/:id" element={<CompanyProfile />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/helpcenter-overview" element={<HelpcenterOverview />} />
        <Route path="/helpcenter-faqs" element={<HelpcenterFaq />} />
        <Route path="/helpcenter-guides" element={<HelpcenterGuides />} />
        <Route path="/helpcenter-support" element={<HelpcenterSupport />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog-sidebar" element={<BlogSidebar />} />
        <Route path="/blog-detail" element={<BlogDetail />} />
        <Route path="/blog-detail/:id" element={<BlogDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/lock-screen" element={<LockScreen />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/contactus" element={<ContactUs />} />
        <Route path="*" element={<Error />} />
        <Route path="/comingsoon" element={<Comingsoom />} />
        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </jobContext.Provider>
  );
}

export default App;
