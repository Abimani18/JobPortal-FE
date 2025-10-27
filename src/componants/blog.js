// import React from "react";
// import { Link } from "react-router-dom";

// import { blogData } from "../data/data";
// import {FiClock, FiCalendar} from "../assets/icons/vander"

// export default function Blog(){
//     return(
//         <>
//         <div className="row g-4 mt-0">
//             {blogData.slice(0,3).map((item,index)=>{
//                 return(
//                     <div className="col-lg-4 col-md-6" key={index}>
//                         <div className="card blog blog-primary shadow rounded overflow-hidden border-0">
//                             <div className="card-img blog-image position-relative overflow-hidden rounded-0">
//                                 <div className="position-relative overflow-hidden">
//                                     <img src={item.image} className="img-fluid" alt=""/>
//                                     <div className="card-overlay"></div>
//                                 </div>
//                             </div>

//                             <div className="card-body blog-content position-relative p-0">
//                                 <div className="blog-tag px-4">
//                                     <Link to="" className="badge bg-primary rounded-pill">{item.tag}</Link>
//                                 </div>
//                                 <div className="p-4">
//                                     <ul className="list-unstyled text-muted small mb-2">
//                                         <li className="d-inline-flex align-items-center me-2"><FiCalendar className="fea icon-ex-sm me-1 text-dark"/>{item.date}</li>
//                                         <li className="d-inline-flex align-items-center"><FiClock className="fea icon-ex-sm me-1 text-dark"/>{item.time}</li>
//                                     </ul>

//                                     <Link to={`/blog-detail/${item.id}`} className="title fw-semibold fs-5 text-dark">{item.title}</Link>
                                    
//                                     <ul className="list-unstyled d-flex justify-content-between align-items-center text-muted mb-0 mt-3">
//                                         <li className="list-inline-item me-2"><Link to="" className="btn btn-link primary text-dark">Read Now <i className="mdi mdi-arrow-right"></i></Link></li>
//                                         <li className="list-inline-item"><span className="text-dark">By</span> <Link to="" className="text-muted link-title">{item.company}</Link></li>
//                                     </ul>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 )
//             })}
//         </div>
//         </>
//     )
// }


import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FiClock, FiCalendar } from "../assets/icons/vander";

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:3001/api/blog/posts"); // fetch top 3
        setBlogs(res.data);
      } catch (err) {
        console.error("Error fetching blogs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) return <p>Loading blogs...</p>;

  return (
    <div className="row g-4 mt-0">
      {blogs.map((item, index) => (
        <div className="col-lg-4 col-md-6" key={index}>
          <div className="card blog blog-primary shadow-lg rounded overflow-hidden border-0">
            <div className="card-img blog-image position-relative overflow-hidden rounded-0">
              <div className="position-relative overflow-hidden">
                <img src={item.image} className="img-fluid" style={{height:"200px"}} alt={item.title} />
                <div className="card-overlay"></div>
              </div>
            </div>

            <div className="card-body blog-content position-relative p-0">
              <div className="blog-tag px-4">
                {/* Use first tag if exists */}
                {item.tags && item.tags[0] && (
                  <Link to="" className="badge bg-primary rounded-pill">
                    {item.tags[0]}
                  </Link>
                )}
              </div>
              <div className="p-4">
                <ul className="list-unstyled text-muted small mb-2">
                  <li className="d-inline-flex align-items-center me-2">
                    <FiCalendar className="fea icon-ex-sm me-1 text-dark" />
                    {new Date(item.publishedAt).toLocaleDateString()}
                  </li>
                  <li className="d-inline-flex align-items-center">
                    <FiClock className="fea icon-ex-sm me-1 text-dark" />
                    {item.readingMins} min read
                  </li>
                </ul>

                <Link to={`/blog-detail/${item.slug}`} className="title fw-semibold fs-5 text-dark">
                  {item.title}
                </Link>

                <ul className="list-unstyled d-flex justify-content-between align-items-center text-muted mb-0 mt-3">
                  <li className="list-inline-item me-2">
                    <Link to={`/blog-detail/${item.slug}`} className="btn btn-link primary text-dark">
                      Read Now <i className="mdi mdi-arrow-right"></i>
                    </Link>
                  </li>
                  <li className="list-inline-item">
                    <span className="text-dark">By</span>{" "}
                    <Link to="" className="text-muted link-title">
                      {item.author?.name || "Unknown"}
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
