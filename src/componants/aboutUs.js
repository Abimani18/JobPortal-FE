import React, { useState } from 'react';
import { Link } from "react-router-dom";

import about1 from '../assets/company logo/image-2.jpg'
import about2 from '../assets/company logo/image-1.jpeg'

import ModalVideo from 'react-modal-video';
import '../../node_modules/react-modal-video/scss/modal-video.scss';

export default function AboutUs({containerClass}){
    let [isOpen, setOpen] = useState(false);
    return(
        <>
            <div className={containerClass}>
                <div className="row g-4 align-items-center">
                    <div className="col-lg-6 col-md-6 mb-5">
                        <div className="about-left">
                            <div className="position-relative shadow rounded img-one">
                                <img src={about1} className="img-fluid rounded" alt=""/>
                            </div>

                            <div className="img-two shadow rounded p-2 bg-white">
                                <img src={about2} className="img-fluid rounded" alt=""/>

                                <div className="position-absolute top-0 start-50 translate-middle">
                                    <Link to="#!" onClick={() => setOpen(true)} className="avatar avatar-md-md rounded-pill shadow card d-flex justify-content-center align-items-center lightbox">
                                        <i className="mdi mdi-play mdi-24px text-primary"></i>
                                    </Link>
                                </div>
                                <ModalVideo
                                    channel="youtube"
                                    youtube={{ mute: 0, autoplay: 0 }}
                                    isOpen={isOpen}
                                    videoId="yba7hPeTSjk"
                                    onClose={() => setOpen(false)} 
                                />
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 col-md-6">
                        <div className="section-title ms-lg-5">
                            <h4 className="title mb-3">Local Jobs, <br/> Real Opportunities.</h4>
                            <p className="text-muted para-desc mb-0">myjobsopening connects talent to verified employers across Tamil Nadu. We specialise in non-IT roles—Retail, Sales, Support, Admin, Logistics, Technicians—while also listing select entry-level IT opportunities. Our goal is simple: clear salary information, city-based discovery, and faster interviews. we focus on reliable job data, candidate privacy, and consistent hiring outcomes.</p>
                        
                            <ul className="list-unstyled text-muted mb-0 mt-3">
                                <li className="mb-1"><span className="text-primary h5 me-2"><i className="mdi mdi-check-circle-outline align-middle"></i></span>Non-IT & IT: Admin & Accounts, Sales/Retail, BPO/Support, Delivery & Logistics</li>
                                <li className="mb-1"><span className="text-primary h5 me-2"><i className="mdi mdi-check-circle-outline align-middle"></i></span>IT & Software: Full-Stack (React/Node), Java/Python, QA/Testing, Cloud/DevOps • Engineering: Mechanical, Electrical, Civil, ECE</li>
                                <li className="mb-1"><span className="text-primary h5 me-2"><i className="mdi mdi-check-circle-outline align-middle"></i></span>Clear monthly salary in INR • City & skill filters • Fast interview updates on WhatsApp/Email</li>
                            </ul>

                            <div className="mt-4">
                                <Link to="/aboutus" className="btn btn-primary">About Us <i className="mdi mdi-arrow-right align-middle"></i></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}