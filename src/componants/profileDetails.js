// import React from "react";
// import { FaEdit, FaPlus } from "react-icons/fa";

// const profileDetails = () => {
  

//   return (
//     <div className="container">
//       <div className="row">
//         {/* Left Sidebar */}
//         <div className="col-md-3 mb-3">
//           <div className="list-group shadow-sm">
//             {quickLinks.map((link, idx) => (
//               <button
//                 key={idx}
//                 className="list-group-item list-group-item-action"
//               >
//                 {link}
//               </button>
//             ))}
//           </div>
//         </div>

//         {/* Main Content */}
//         <div className="col-md-9">
//           {/* Career Preferences */}
//           <div className="card mb-4 shadow-sm p-3">
//             <div className="d-flex justify-content-between align-items-center mb-2">
//               <h5 className="mb-0">Your career preferences</h5>
//               <FaEdit className="text-secondary" style={{ cursor: "pointer" }} />
//             </div>
//             <div className="row text-muted">
//               <div className="col-sm-6 mb-2">
//                 <small>Preferred job type</small>
//                 <p className="mb-0">{careerPreferences.jobType}</p>
//               </div>
//               <div className="col-sm-6 mb-2">
//                 <small>Availability to work</small>
//                 <p className="mb-0">{careerPreferences.availability}</p>
//               </div>
//               <div className="col-sm-6 mb-2">
//                 <small>Preferred location</small>
//                 <p className="mb-0">{careerPreferences.location}</p>
//               </div>
//             </div>
//           </div>

//           {/* Education */}
//           <div className="card mb-4 shadow-sm p-3">
//             <div className="d-flex justify-content-between align-items-center mb-3">
//               <h5 className="mb-0">Education</h5>
//               <button className="btn btn-link text-primary p-0">
//                 Add <FaPlus className="ms-1" />
//               </button>
//             </div>
//             {education.map((edu, idx) => (
//               <div key={idx} className="mb-3">
//                 <div className="d-flex justify-content-between align-items-center">
//                   <strong>{edu.degree}</strong>
//                   <FaEdit className="text-secondary" style={{ cursor: "pointer" }} />
//                 </div>
//                 <small className="text-muted">{edu.details}</small>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default profileDetails;
