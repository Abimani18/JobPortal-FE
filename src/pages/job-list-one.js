
// import React, { useContext, useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// import bg1 from "../assets/images/hero/bg.jpg";
// import Navbar from "../componants/navbar";
// import AboutTwo from "../componants/aboutTwo";
// import Footer from "../componants/footer";
// import ScrollTop from "../componants/scrollTop";

// import { FiClock, FiMapPin, FiBookmark } from "../assets/icons/vander";
// import axios from "axios";
// import { jobContext } from "../App";

// export default function JobListOne() {
//   const { jobList, setJobList } = useContext(jobContext);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [locationFilter, setLocationFilter] = useState("");
//   const [jobTypeFilter, setJobTypeFilter] = useState("");

//   // Fetch jobs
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

//   // Extract unique filters dynamically
//   const uniqueLocations = [...new Set(jobList.map((job) => job.country))];
//   const uniqueJobTypes = [...new Set(jobList.map((job) => job.jobtype))];
// // Apply filters
// const filteredJobs = jobList
//   .filter((job) => {
//     const matchSearch =
//       searchTerm === "" ||
//       job.title?.toLowerCase().includes(searchTerm.toLowerCase()) || // job title
//       job.name?.toLowerCase().includes(searchTerm.toLowerCase()); // company name

//     const matchLocation =
//       locationFilter === "" || job.country === locationFilter;

//     const matchJobType =
//       jobTypeFilter === "" || job.jobtype === jobTypeFilter;

//     return matchSearch && matchLocation && matchJobType;
//   })
//   // ✅ Sort by latest createdAt first
//   .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));


//   return (
//     <>
//       <Navbar navClass="defaultscroll sticky" navLight={true} />

//       <section
//         className="bg-half-170 d-table w-100"
//         style={{ backgroundImage: `url(${bg1})`, backgroundPosition: "top" }}
//       >
//         <div className="bg-overlay bg-gradient-overlay"></div>
//         <div className="container">
//           <div className="row mt-5 justify-content-center">
//             <div className="col-12">
//               <div className="title-heading text-center">
//                 <h5 className="heading fw-semibold mb-0 sub-heading text-white title-dark">
//                   Job Vacancies
//                 </h5>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <div className="position-relative">
//         <div className="shape overflow-hidden text-white">
//           <svg
//             viewBox="0 0 2880 48"
//             fill="none"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             <path
//               d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z"
//               fill="currentColor"
//             ></path>
//           </svg>
//         </div>
//       </div>

//       <section className="section">
//         <div className="container">
//           {/* 🔎 Filters Section */}
//           <div className="row justify-content-center">
//             <div className="col-12 mt-4">
//               <div className="features-absolute">
//                 <div className="d-md-flex justify-content-between align-items-center bg-white shadow rounded p-4 gap-3">
//                   {/* Search */}
//                   <input
//                     type="text"
//                     className="form-control"
//                     placeholder="Search by company or job title"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                   />

//                   {/* Location Filter */}
//                   <select
//                     className="form-select"
//                     value={locationFilter}
//                     onChange={(e) => setLocationFilter(e.target.value)}
//                   >
//                     <option value="">All Locations</option>
//                     {uniqueLocations.map((loc, i) => (
//                       <option key={i} value={loc}>
//                         {loc}
//                       </option>
//                     ))}
//                   </select>

//                   {/* Job Type Filter */}
//                   <select
//                     className="form-select"
//                     value={jobTypeFilter}
//                     onChange={(e) => setJobTypeFilter(e.target.value)}
//                   >
//                     <option value="">All Job Types</option>
//                     {uniqueJobTypes.map((type, i) => (
//                       <option key={i} value={type}>
//                         {type}
//                       </option>
//                     ))}
//                   </select>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Jobs List */}
//         <div className="container mt-60">
//           <div className="row g-4">
//             {filteredJobs.length > 0 ? (
//               filteredJobs.map((item, index) => (
//                 <div className="col-12" key={index}>
//                   <div className="job-post job-post-list rounded shadow p-4 d-md-flex align-items-center justify-content-between position-relative">
//                     <div className="d-flex align-items-center w-310px">
//                       <img
//                         src={item.image}
//                         className="avatar avatar-small rounded shadow p-3 bg-white"
//                         alt=""
//                       />
//                       <div className="ms-3">
//                         <Link
//                           to={`/job-detail-one/${item._id}`}
//                           className="h5 title text-dark"
//                         >
//                           {item.title}
//                         </Link>
//                         <p className="text-muted mb-0">
//                           {item.name || "Company"}
//                         </p>
//                       </div>
//                     </div>

//                     <div className="d-flex align-items-center justify-content-between d-md-block mt-3 mt-md-0 w-100px">
//                       <span className="badge bg-soft-primary rounded-pill">
//                         {item.jobtype}
//                       </span>
//                       <span className="text-muted d-flex align-items-center fw-medium mt-md-2">
//                         <FiClock className="fea icon-sm me-1 align-middle" />
//                         {item?.createdAt &&
//                           new Date(item.createdAt).toLocaleDateString("en-US", {
//                             year: "numeric",
//                             month: "short",
//                             day: "numeric",
//                           })}
//                       </span>
//                     </div>

//                     <div className="d-flex align-items-center justify-content-between d-md-block mt-2 mt-md-0 w-130px">
//                       <span className="text-muted d-flex align-items-center">
//                         <FiMapPin className="fea icon-sm me-1 align-middle" />
//                         {item.country}
//                       </span>
//                       <span className="d-flex fw-medium mt-md-2">
//                         $ {item.salary}
//                       </span>
//                     </div>

//                     <div className="mt-3 mt-md-0">
//                       <Link
//                         to=""
//                         className="btn btn-sm btn-icon btn-pills btn-soft-primary bookmark"
//                       >
//                         <FiBookmark className="icons" />
//                       </Link>
//                       <Link
//                         to={`/job-detail-one/${item._id}`}
//                         className="btn btn-sm btn-primary w-full ms-md-1"
//                       >
//                         Apply Now
//                       </Link>
//                     </div>
//                   </div>
//                 </div>
//               ))
//             ) : (
//               <p className="text-center">No jobs found 🚫</p>
//             )}
//           </div>
//         </div>

//         <AboutTwo />
//       </section>

//       <Footer top={true} />
//       <ScrollTop />
//     </>
//   );
// }



import React, { useContext, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import bg1 from "../assets/images/hero/bg.jpg";
import Navbar from "../componants/navbar";
import AboutTwo from "../componants/aboutTwo";
import Footer from "../componants/footer";
import ScrollTop from "../componants/scrollTop";
import SaveButton from "../componants/saveButton";

import { FiClock, FiMapPin} from "../assets/icons/vander";
import axios from "axios";
import { jobContext } from "../App";
import { jobApi } from "../utils/axios";

export default function JobListOne() {
  const { jobList, setJobList } = useContext(jobContext);
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [jobTypeFilter, setJobTypeFilter] = useState("");
  const Location = useLocation()
  const {title} = Location.state || {};
  // Fetch jobs
  const fetchData = async () => {
    try {
      const res = await jobApi.get("/allJobs");
      setJobList(res.data.jobs);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchData();
    if(title){
      setSearchTerm(title)
    }
  }, [title]);

  // Extract unique filters dynamically
  const uniqueLocations = [...new Set(jobList.map((job) => job.country))];
  const uniqueJobTypes = [...new Set(jobList.map((job) => job.jobtype))];
// Apply filters
const filteredJobs = jobList
  .filter((job) => {
    const matchSearch =
      searchTerm === "" ||
      job.title?.toLowerCase().includes(searchTerm.toLowerCase()) || // job title
      job.name?.toLowerCase().includes(searchTerm.toLowerCase()); // company name

    const matchLocation =
      locationFilter === "" || job.country === locationFilter;

    const matchJobType =
      jobTypeFilter === "" || job.jobtype === jobTypeFilter;

    return matchSearch && matchLocation && matchJobType;
  })
  // ✅ Sort by latest createdAt first
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));


  return (
    <>
      <Navbar navClass="defaultscroll sticky"  />

      <section
        className="bg-half-170 d-table w-100"
        style={{ backgroundImage: `url(${bg1})`, backgroundPosition: "top" }}
      >
        <div className="bg-overlay bg-gradient-overlay"></div>
        <div className="container">
          <div className="row mt-5 justify-content-center">
            <div className="col-12">
              <div className="title-heading text-center">
                <h5 className="heading fw-semibold mb-0 sub-heading text-white title-dark">
                  Job Vacancies
                </h5>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="position-relative">
        <div className="shape overflow-hidden text-white">
          <svg
            viewBox="0 0 2880 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* 🔎 Filters Section */}
          <div className="row justify-content-center">
            <div className="col-12 mt-4">
              <div className="features-absolute">
                <div className="d-md-flex justify-content-between align-items-center bg-white shadow rounded p-4 gap-3">
                  {/* Search */}
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by company or job title"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />

                  {/* Location Filter */}
                  <select
                    className="form-select"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                  >
                    <option value="">All Locations</option>
                    {uniqueLocations.map((loc, i) => (
                      <option key={i} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>

                  {/* Job Type Filter */}
                  <select
                    className="form-select"
                    value={jobTypeFilter}
                    onChange={(e) => setJobTypeFilter(e.target.value)}
                  >
                    <option value="">All Job Types</option>
                    {uniqueJobTypes.map((type, i) => (
                      <option key={i} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Jobs List */}
        <div className="container mt-60">
          <div className="row g-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((item, index) => (
                <div className="col-12" key={index}>
                  <div className="job-post job-post-list rounded shadow p-4 d-md-flex align-items-center justify-content-between position-relative">
                    <div className="d-flex align-items-center w-310px">
                      <img
                        src={item.image}
                        className="avatar avatar-small rounded shadow p-3 bg-white"
                        alt=""
                      />
                      <div className="ms-3">
                        <Link
                          to={`/job-detail-one/${item._id}`}
                          className="h5 title text-dark"
                        >
                          {item.title}
                        </Link>
                        <p className="text-muted mb-0">
                          {item.name || "Company"}
                        </p>
                      </div>
                    </div>

                    <div className="d-flex align-items-center justify-content-between d-md-block mt-3 mt-md-0 w-100px">
                      <span className="badge bg-soft-primary rounded-pill">
                        {item.jobtype}
                      </span>
                      <span className="text-muted d-flex align-items-center fw-medium mt-md-2">
                        <FiClock className="fea icon-sm me-1 align-middle" />
                        {item?.createdAt &&
                          new Date(item.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                      </span>
                    </div>

                    <div className="d-flex align-items-center justify-content-between d-md-block mt-2 mt-md-0 w-130px">
                      <span className="text-muted d-flex align-items-center">
                        <FiMapPin className="fea icon-sm me-1 align-middle" />
                        {item.country}
                      </span>
                      <span className="d-flex fw-medium mt-md-2">
                        $ {item.salary}
                      </span>
                    </div>

                    <div className="mt-3 mt-md-0">
                     <SaveButton job={item} />

                      <Link
                        to={`/job-detail-one/${item._id}`}
                        className="btn btn-sm btn-primary w-full ms-md-1"
                      >
                        Apply Now
                      </Link>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center">No jobs found 🚫</p>
            )}
          </div>
        </div>

        <AboutTwo />
      </section>

      <Footer top={true} />
      <ScrollTop />
    </>
  );
}
