

// import React, { useState, useEffect, useCallback } from "react";
// import axios from "axios";
// import ResumeSection from "../ResumeSection";
// import { FaCalendarAlt, FaEdit, FaPlus, FaTrash, FaCamera } from "react-icons/fa";
// import "./profile.css";

// const API_BASE = "http://localhost:3001";
// const quickLinks = ["CareerPreferences","Education","KeySkills","Languages","Internships","Projects","ProfileSummary","Accomplishments","CompetitiveExams","Employment","AcademicAchievements","Resume"];

// const Profile = () => {
//   const token = localStorage.getItem("token");
//   const [profile, setProfile] = useState(null);
//   const [editingSection, setEditingSection] = useState(null);
//   const [editingIndex, setEditingIndex] = useState(null);
//   const [newTitle, setNewTitle] = useState("");
//   const [newValue, setNewValue] = useState("");
//   const [previewPhoto, setPreviewPhoto] = useState(null);


//   // ---------- Calculate Profile Completion ----------
//   const calculateCompletion = useCallback((prof) => {
//     if (!prof) return 0;
//     const personalFields = ["name","role","company","location","gender","dob","phone","email"];
//     let personalFilled = personalFields.filter(f => prof[f]?.trim()).length;
//     if (prof.photo?.path) personalFilled++;
//     const personalPct = (personalFilled / (personalFields.length + 1)) * 40;

//     let sectionFilled = 0;
//     quickLinks.forEach(sec => {
//       if (sec === "Resume" && prof.resume?.name) sectionFilled++;
//       else if (prof.sections?.[sec]?.length) sectionFilled++;
//     });
//     return Math.round(personalPct + Math.min(sectionFilled * 5, 60));
//   }, []);

//   // ---------- Fetch Profile (once) ----------
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const res = await axios.get(`${API_BASE}/api/profile`, { headers: { Authorization: `Bearer ${token}` } });
//         const prof = res.data;
//         prof.sections = prof.sections || {};
//         quickLinks.forEach(sec => { if (!prof.sections[sec]) prof.sections[sec] = []; });
//         prof.profileCompletion = calculateCompletion(prof);
//         setProfile(prof);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchProfile();
//   }, [token, calculateCompletion]);

//   // ---------- Save Profile ----------
//   const saveProfile = async (updatedProfile) => {
//     try {
//       await axios.post(`${API_BASE}/api/profile`, updatedProfile, { headers: { Authorization: `Bearer ${token}` } });
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   // ---------- Add/Edit Section ----------
//   const handleSubmit = () => {
//     if (!newTitle.trim() && !newValue.trim()) return;
//     const updatedSections = { ...profile.sections };
//     if (!updatedSections[editingSection]) updatedSections[editingSection] = [];
//     if (editingIndex != null) updatedSections[editingSection][editingIndex] = { title: newTitle, value: newValue };
//     else updatedSections[editingSection].push({ title: newTitle, value: newValue });
//     updatedSections[editingSection] = updatedSections[editingSection].filter(item => item.title && item.value);

//     const updatedProfile = { ...profile, sections: updatedSections };
//     updatedProfile.profileCompletion = calculateCompletion(updatedProfile);

//     setProfile(updatedProfile);
//     saveProfile(updatedProfile);

//     setEditingSection(null);
//     setEditingIndex(null);
//     setNewTitle("");
//     setNewValue("");
//   };

//   // ---------- Delete Section ----------
//   const handleDelete = (section, index) => {
//     const updatedSections = { ...profile.sections };
//     updatedSections[section].splice(index, 1);
//     const updatedProfile = { ...profile, sections: updatedSections };
//     updatedProfile.profileCompletion = calculateCompletion(updatedProfile);
//     setProfile(updatedProfile);
//     saveProfile(updatedProfile);
//   };

//   // ---------- Handle Photo Upload ----------
//   const handlePhotoChange = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;
//     setPreviewPhoto(URL.createObjectURL(file));

//     const formData = new FormData();
//     formData.append("photo", file);

//     try {
//       const res = await axios.post(`${API_BASE}/api/profile/upload-photo`, formData, {
//         headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
//       });
//       const updatedProfile = { ...profile, photo: res.data.photo };
//       updatedProfile.profileCompletion = calculateCompletion(updatedProfile);
//       setProfile(updatedProfile);
//       // setPreviewPhoto(null); // remove temporary preview after backend update
//     } catch (err) {
//       console.error("Photo upload failed:", err);
//     }
//   };

//   if (!token){
//     return <>
//     <div className="text-center text-danger py-5">Login Again...</div>;
//     </>
//   } 

//   // ---------- Photo Source ----------
//   const photoSrc = previewPhoto || (profile.photo?.path ? `${API_BASE}${profile.photo.path.replace(/ /g, '%20')}?t=${Date.now()}` : "https://static.vecteezy.com/system/resources/previews/036/280/651/large_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg");

//   const scrollToSection = id => {
//     const el = document.getElementById(id);
//     if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
//   };

//   return (
//     <div className="bg-light min-vh-100">
//       <header className="navbar navbar-expand-md navbar-light bg-white shadow-sm px-4 py-2 mb-4">
//         <a className="navbar-brand fw-bold text-success" href="#">MyJobOpenings</a>
//       </header>

//       <main className="container">
//         {/* Profile Header */}
//         <div className="card shadow-lg mb-4 p-3 d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
//           <div className="d-flex align-items-center gap-3 col-md-7 p-3">
//             <div className="position-relative">
//               <div className="rounded-circle border border-success d-flex align-items-center justify-content-center overflow-hidden" style={{ width: "112px", height: "112px", borderWidth: "6px" }}>
//                 <img src={photoSrc} alt="Profile" className="img-fluid rounded-circle" />
//                 <label htmlFor="photo-upload" className="position-absolute bottom-0 end-0 bg-white rounded-circle p-1" style={{ cursor: "pointer" }}>
//                   <FaCamera className="text-success" />
//                 </label>
//                 <input type="file" id="photo-upload" className="d-none" onChange={handlePhotoChange} />
//               </div>
//               <div className="position-absolute bottom-0 start-50 translate-middle-x bg-white text-success small px-2 rounded border border-success">
//                 {profile.profileCompletion}%
//               </div>
//             </div>

//             <div className="flex-grow-1">
//               <h1 className="h4 mb-1">{profile.name || "Your Name"}</h1>
//               <p className="mb-1">{profile.role || "Your Role"}</p>
//             </div>
//           </div>
//         </div>

//         <div className="row">
//           <div className="col-md-3 mb-3">
//             <div className="list-group shadow-lg position-sticky" style={{ top: "20px" }}>
//               {quickLinks.map((link, idx) => (
//                 <button key={idx} className="list-group-item list-group-item-action p-3" onClick={() => scrollToSection(link)}>{link}</button>
//               ))}
//             </div>
//           </div>

//           <div className="col-md-9">
//             {quickLinks.filter(s => s !== "Resume").map(section => (
//               <div key={section} className="card card-hover mb-4 shadow-sm p-3" id={section}>
//                 <div className="d-flex justify-content-between align-items-center mb-3">
//                   <h5>{section}</h5>
//                   <button className="btn btn-link text-primary p-0" onClick={() => { setEditingSection(section); setEditingIndex(null); setNewTitle(""); setNewValue(""); }}>
//                     Add <FaPlus className="ms-1" />
//                   </button>
//                 </div>

//                 {(profile.sections[section] || []).map((item, idx) => (
//                   <div key={idx} className="mb-2 d-flex justify-content-between align-items-center">
//                     <div>
//                       <strong>{item.title}</strong><br />
//                       <small className="text-muted">{item.value}</small>
//                     </div>
//                     <div>
//                       <FaEdit className="text-secondary me-2" style={{ cursor: "pointer" }} onClick={() => { setEditingSection(section); setEditingIndex(idx); setNewTitle(item.title); setNewValue(item.value); }} />
//                       <FaTrash className="text-danger" style={{ cursor: "pointer" }} onClick={() => handleDelete(section, idx)} />
//                     </div>
//                   </div>
//                 ))}

//                 {editingSection === section && (
//                   <div className="input-box mt-2">
//                     <input type="text" className="form-control mb-2" placeholder="Title" value={newTitle} onChange={e => setNewTitle(e.target.value)} />
//                     <input type="text" className="form-control mb-2" placeholder="Details" value={newValue} onChange={e => setNewValue(e.target.value)} />
//                     <button className="btn btn-primary btn-sm" onClick={handleSubmit}>Submit</button>
//                     <button className="btn btn-secondary btn-sm ms-2" onClick={() => setEditingSection(null)}>Cancel</button>
//                   </div>
//                 )}
//               </div>
//             ))}

//             <ResumeSection profile={profile} setProfile={setProfile} />
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// };

// export default Profile;

import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import ResumeSection from "../ResumeSection";
import { FaCalendarAlt, FaEdit, FaPlus, FaTrash, FaCamera, FaUser } from "react-icons/fa";
import "./profile.css";
import Navbar from "../navbar";

const API_BASE = "http://localhost:3001";
const quickLinks = [
  "CareerPreferences","Education","KeySkills","Languages","Internships",
  "Projects","ProfileSummary","Accomplishments","CompetitiveExams",
  "Employment","AcademicAchievements","Resume"
];

const defaultProfile = {
  name: "",
  role: "",
  company: "",
  location: "",
  gender: "",
  dob: "",
  phone: "",
  email: "",
  photo: null,
  resume: null,
  sections: quickLinks.reduce((acc, sec) => ({ ...acc, [sec]: [] }), {}),
  profileCompletion: 0
};

const Profile = () => {
  const token = localStorage.getItem("token");
  const [profile, setProfile] = useState(null);
  const [editingSection, setEditingSection] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [newValue, setNewValue] = useState("");
  const [previewPhoto, setPreviewPhoto] = useState(null);

  // ---------- Calculate Profile Completion ----------
  const calculateCompletion = useCallback((prof) => {
    if (!prof) return 0;
    const personalFields = ["name","role","company","location","gender","dob","phone","email"];
    let personalFilled = personalFields.filter(f => prof[f]?.trim()).length;
    if (prof.photo?.path) personalFilled++;
    const personalPct = (personalFilled / (personalFields.length + 1)) * 40;

    let sectionFilled = 0;
    quickLinks.forEach(sec => {
      if (sec === "Resume" && prof.resume?.name) sectionFilled++;
      else if (prof.sections?.[sec]?.length) sectionFilled++;
    });
    return Math.round(personalPct + Math.min(sectionFilled * 5, 60));
  }, []);

  // ---------- Fetch Profile (once) ----------
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/profile`, { headers: { Authorization: `Bearer ${token}` } });
        const prof = res.data || defaultProfile;
        prof.sections = prof.sections || {};
        quickLinks.forEach(sec => { if (!prof.sections[sec]) prof.sections[sec] = []; });
        prof.profileCompletion = calculateCompletion(prof);
        setProfile(prof);
      } catch (err) {
        console.error(err);
        setProfile(defaultProfile);
      }
    };
    if(token) fetchProfile();
  }, [token, calculateCompletion]);

  // ---------- Save Profile ----------
  // const saveProfile = async (updatedProfile) => {
  //   try {
  //     await axios.post(`${API_BASE}/api/profile`, updatedProfile, { headers: { Authorization: `Bearer ${token}` } });
  //   } catch (err) {
  //     console.error("Error saving profile:", err);
  //   }
  // };
  const saveProfile = async (updatedProfile) => {
  try {
    const { profileCompletion, ...dataToSave } = updatedProfile; // remove computed field
    await axios.post(`${API_BASE}/api/profile`, dataToSave, {
      headers: { Authorization: `Bearer ${token}` },
    });
  } catch (err) {
    console.error("Error saving profile:", err);
  }
};


  // ---------- Add/Edit Section ----------
  // const handleSubmit = () => {
  //   if (!newTitle.trim() && !newValue.trim()) return;
  //   const updatedSections = { ...profile.sections };
  //   if (!updatedSections[editingSection]) updatedSections[editingSection] = [];
  //   if (editingIndex != null) updatedSections[editingSection][editingIndex] = { title: newTitle, value: newValue };
  //   else updatedSections[editingSection].push({ title: newTitle, value: newValue });
  //   updatedSections[editingSection] = updatedSections[editingSection].filter(item => item.title && item.value);

  //   const updatedProfile = { ...profile, sections: updatedSections };
  //   updatedProfile.profileCompletion = calculateCompletion(updatedProfile);

  //   setProfile(updatedProfile);
  //   saveProfile(updatedProfile);

  //   setEditingSection(null);
  //   setEditingIndex(null);
  //   setNewTitle("");
  //   setNewValue("");
  // };

  // ---------- Add/Edit Section ----------
const handleSubmit = () => {
  // ✅ Require title only
  if (!newTitle.trim()) return; 

  const updatedSections = { ...profile.sections };
  if (!updatedSections[editingSection]) updatedSections[editingSection] = [];

  const newItem = { title: newTitle.trim() };
  if (newValue.trim()) newItem.value = newValue.trim(); // optional details

  if (editingIndex != null) {
    updatedSections[editingSection][editingIndex] = newItem;
  } else {
    updatedSections[editingSection].push(newItem);
  }

  // filter only items with a title
  updatedSections[editingSection] = updatedSections[editingSection].filter(item => item.title);

  const updatedProfile = { ...profile, sections: updatedSections };
  updatedProfile.profileCompletion = calculateCompletion(updatedProfile);

  setProfile(updatedProfile);
  saveProfile(updatedProfile);

  // reset fields
  setEditingSection(null);
  setEditingIndex(null);
  setNewTitle("");
  setNewValue("");
};


  // ---------- Delete Section ----------
  const handleDelete = (section, index) => {
    const updatedSections = { ...profile.sections };
    updatedSections[section].splice(index, 1);
    const updatedProfile = { ...profile, sections: updatedSections };
    updatedProfile.profileCompletion = calculateCompletion(updatedProfile);
    setProfile(updatedProfile);
    saveProfile(updatedProfile);
  };

  // ---------- Handle Photo Upload ----------
  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPreviewPhoto(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("photo", file);

    try {
      const res = await axios.post(`${API_BASE}/api/profile/upload-photo`, formData, {
        headers: { Authorization: `Bearer ${token}`, "Content-Type": "multipart/form-data" }
      });
      const updatedProfile = { ...profile, photo: res.data.photo };
      updatedProfile.profileCompletion = calculateCompletion(updatedProfile);
      setProfile(updatedProfile);
    } catch (err) {
      console.error("Photo upload failed:", err);
    }
  };

  // ---------- Handle Personal Field Change ----------
  const handlePersonalChange = (field, value) => {
    const updatedProfile = { ...profile, [field]: value };
    updatedProfile.profileCompletion = calculateCompletion(updatedProfile);
    setProfile(updatedProfile);
    saveProfile(updatedProfile);
  };

  if (!token) return <div className="text-center text-danger py-5">Login Again...</div>;
  if (!profile) return <div className="text-center py-5">Loading Profile...</div>;

  const photoSrc = previewPhoto || (profile.photo?.path ? `${API_BASE}${profile.photo.path.replace(/ /g, '%20')}?t=${Date.now()}` : "https://static.vecteezy.com/system/resources/previews/036/280/651/large_2x/default-avatar-profile-icon-social-media-user-image-gray-avatar-icon-blank-profile-silhouette-illustration-vector.jpg");

  const scrollToSection = id => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="bg-light min-vh-100">
       <Navbar navClass="defaultscroll sticky"/>
      {/* <header className="navbar navbar-expand-md navbar-light bg-white shadow-sm px-4 py-2 mb-4">
        <a className="navbar-brand fw-bold text-success" href="#">MyJobOpenings</a>
      </header> */}

      <main className="container" style={{marginTop:"100px"}}>
        {/* Profile Header */}
        {/* <div className="card shadow-lg mb-4 p-3 d-flex flex-column flex-md-row align-items-start align-items-md-center justify-content-between gap-3">
          <div className="d-flex align-items-center gap-3 col-md-7 p-3">
            <div className="position-relative">
              <div className="rounded-circle border border-success d-flex align-items-center justify-content-center overflow-hidden" style={{ width: "112px", height: "112px", borderWidth: "6px" }}>
                <img src={photoSrc} alt="Profile" className="img-fluid rounded-circle" />
                <label htmlFor="photo-upload" className="position-absolute bottom-0 end-0 bg-white rounded-circle p-1" style={{ cursor: "pointer" }}>
                  <FaCamera className="text-success" />
                </label>
                <input type="file" id="photo-upload" className="d-none" onChange={handlePhotoChange} />
              </div>
              <div className="position-absolute bottom-0 start-50 translate-middle-x bg-white text-success small px-2 rounded border border-success">
                {profile.profileCompletion}%
              </div>
            </div>

            <div className="flex-grow-1">
              <input
                className="h4 mb-1 form-control"
                placeholder="Your Name"
                value={profile.name}
                onChange={e => handlePersonalChange("name", e.target.value)}
              />
              <input
                className="mb-1 form-control"
                placeholder="Your Role"
                value={profile.role}
                onChange={e => handlePersonalChange("role", e.target.value)}
              />
              <input
                className="mb-1 form-control"
                placeholder="Company"
                value={profile.company}
                onChange={e => handlePersonalChange("company", e.target.value)}
              />
            </div>
          </div>
        </div> */}
        <div className="card shadow-lg mb-4 p-4">
  <div className="row align-items-center gy-4">
    {/* Profile Photo */}
    <div className="col-12 col-md-4 d-flex flex-column align-items-center">
      <div className="position-relative mb-3">
        <div
          className="rounded-circle border border-success d-flex align-items-center justify-content-center overflow-hidden"
          style={{
            width: "120px",
            height: "120px",
            borderWidth: "6px",
          }}
        >
          <img
            src={photoSrc}
            alt="Profile"
            className="img-fluid rounded-circle"
            style={{ objectFit: "cover", width: "100%", height: "100%" }}
          />
          <label
            htmlFor="photo-upload"
            className="position-absolute bottom-0 end-0 bg-white rounded-circle p-2 shadow"
            style={{ cursor: "pointer" }}
          >
            <FaCamera className="text-success" />
          </label>
          <input
            type="file"
            id="photo-upload"
            className="d-none"
            onChange={handlePhotoChange}
          />
        </div>
        <div className="text-center mt-4 fw-semibold text-success small">
           {profile.profileCompletion}%
        </div>
      </div>
    </div>

    {/* Profile Details */}
    <div className="col-12 col-md-8">
      <div className="row g-3">
        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Full Name"
            value={profile.name || ""}
            onChange={(e) => handlePersonalChange("name", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Role"
            value={profile.role || ""}
            onChange={(e) => handlePersonalChange("role", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Company"
            value={profile.company || ""}
            onChange={(e) => handlePersonalChange("company", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Location"
            value={profile.location || ""}
            onChange={(e) => handlePersonalChange("location", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Gender"
            value={profile.gender || ""}
            onChange={(e) => handlePersonalChange("gender", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Date of Birth"
            type="date"
            value={profile.dob || ""}
            onChange={(e) => handlePersonalChange("dob", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Phone Number"
            type="tel"
            value={profile.phone || ""}
            onChange={(e) => handlePersonalChange("phone", e.target.value)}
          />
        </div>

        <div className="col-md-6">
          <input
            className="form-control"
            placeholder="Email Address"
            type="email"
            value={profile.email || ""}
            onChange={(e) => handlePersonalChange("email", e.target.value)}
            
          />
        </div>
      </div>
    </div>
  </div>
</div>


        <div className="row">
          {/* Sidebar */}
          <div className="col-md-3 mb-3">
            <div className="list-group shadow-lg position-sticky" style={{ top: "20px" }}>
              {quickLinks.map((link, idx) => (
                <button key={idx} className="list-group-item list-group-item-action p-3" onClick={() => scrollToSection(link)}>{link}</button>
              ))}
            </div>
          </div>

          {/* Sections */}
          <div className="col-md-9">
            {quickLinks.filter(s => s !== "Resume").map(section => (
              <div key={section} className="card card-hover mb-4 shadow-sm p-3" id={section}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5>{section}</h5>
                  <button className="btn btn-link text-primary p-0" onClick={() => { setEditingSection(section); setEditingIndex(null); setNewTitle(""); setNewValue(""); }}>
                    Add <FaPlus className="ms-1" />
                  </button>
                </div>

                {(profile.sections[section] || []).map((item, idx) => (
                  <div key={idx} className="mb-2 d-flex justify-content-between align-items-center">
                    <div>
                      <strong>{item.title}</strong><br />
                      <small className="text-muted">{item.value}</small>
                    </div>
                    <div>
                      <FaEdit className="text-secondary me-2" style={{ cursor: "pointer" }} onClick={() => { setEditingSection(section); setEditingIndex(idx); setNewTitle(item.title); setNewValue(item.value); }} />
                      <FaTrash className="text-danger" style={{ cursor: "pointer" }} onClick={() => handleDelete(section, idx)} />
                    </div>
                  </div>
                ))}

                {editingSection === section && (
                  <div className="input-box mt-2">
                    <div className="mb-2">
  <label className="form-label">
    Title <span className="text-danger">*</span>
  </label>
  <input
    type="text"
    className="form-control"
    placeholder="Title (required)"
    value={newTitle}
    onChange={(e) => setNewTitle(e.target.value)}
  />
</div>

                    {/* <input type="text" className="form-control mb-2" placeholder="Title" value={newTitle} onChange={e => setNewTitle(e.target.value)} required/> */}
                    <input type="text" className="form-control mb-2" placeholder="Details" value={newValue} onChange={e => setNewValue(e.target.value)} />
                    <button className="btn btn-primary btn-sm" onClick={handleSubmit}>Submit</button>
                    <button className="btn btn-secondary btn-sm ms-2" onClick={() => setEditingSection(null)}>Cancel</button>
                  </div>
                )}
              </div>
            ))}

            <ResumeSection profile={profile} setProfile={setProfile} />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;


