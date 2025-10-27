import React, { useState } from "react";
import { FaEdit, FaDownload, FaTrash, FaUpload } from "react-icons/fa";
import axios from "axios";

const ResumeSection = ({ profile, setProfile }) => {
  const token = localStorage.getItem("token");
  const [uploading, setUploading] = useState(false);

  // ---------- Helper: Calculate completion ----------
  const calculateCompletion = (prof) => {
    const personalFields = [
      "name",
      "role",
      "company",
      "location",
      "gender",
      "dob",
      "phone",
      "email",
    ];
    let personalFilled = personalFields.filter((f) => prof[f]?.trim()).length;
    if (prof.photo) personalFilled++;
    let personalPct = (personalFilled / (personalFields.length + 1)) * 40;

    let sectionKeys = Object.keys(prof.sections || {});
    let sectionFilled = sectionKeys.filter(
      (key) => prof.sections[key]?.length > 0
    ).length;
    if (prof.resume?.name) sectionFilled++;
    let sectionPct = Math.min(sectionFilled * 5, 60);

    return Math.round(personalPct + sectionPct);
  };

  // ---------- Refresh profile ----------
  const refreshProfile = async () => {
    try {
      const res = await axios.get("http://localhost:3001/api/profile", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const updatedProfile = { ...res.data };
      updatedProfile.profileCompletion = calculateCompletion(updatedProfile);
      setProfile(updatedProfile);
    } catch (err) {
      console.error("Failed to refresh profile:", err);
    }
  };

  // ---------- Upload resume ----------
  const handleUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("resume", file);

    try {
      await axios.post(
        "http://localhost:3001/api/profile/upload-resume",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      await refreshProfile();
    } catch (err) {
      console.error("Resume upload failed:", err);
      alert("Resume upload failed");
    } finally {
      setUploading(false);
    }
  };

  // ---------- Delete resume (fixed endpoint + logic) ----------
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete your resume?")) return;
    try {
      await axios.delete("http://localhost:3001/api/profile/delete-resume", {
        headers: { Authorization: `Bearer ${token}` },
      });
      await refreshProfile();
    } catch (err) {
      console.error("Resume delete failed:", err);
      alert("Resume delete failed");
    }
  };

  // ---------- Download resume ----------
  const handleDownload = () => {
    if (profile?.resume?.path) {
      window.open(`http://localhost:3001${profile.resume.path}`, "_blank");
    } else {
      alert("No resume available for download");
    }
  };

  return (
    <div className="card card-hover mb-4 shadow-sm p-4" id="Resume">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Resume</h5>
        <FaEdit className="text-secondary" style={{ cursor: "pointer" }} />
      </div>

      <p className="text-muted mb-3">
        Your resume is the first impression you make on potential employers.
      </p>

      {profile?.resume?.name && (
        <div className="d-flex align-items-center justify-content-between mb-3 p-2 border rounded">
          <div>
            <strong>{profile.resume.name}</strong>
            <p className="mb-0 text-muted" style={{ fontSize: "0.85rem" }}>
              Uploaded on {profile.resume.uploadedOn}
            </p>
          </div>
          <div className="d-flex gap-3">
            <FaDownload
              className="text-primary"
              style={{ cursor: "pointer" }}
              onClick={handleDownload}
            />
            <FaTrash
              className="text-danger"
              style={{ cursor: "pointer" }}
              onClick={handleDelete}
            />
          </div>
        </div>
      )}

      <label
        htmlFor="resume-upload"
        className="d-block p-4 border border-dashed rounded text-center text-primary fw-bold"
        style={{ cursor: "pointer" }}
      >
        {uploading ? (
          "Uploading..."
        ) : (
          <>
            <FaUpload className="me-1" /> Upload / Update Resume
          </>
        )}
        <input
          id="resume-upload"
          type="file"
          accept=".doc,.docx,.rtf,.pdf"
          onChange={handleUpload}
          style={{ display: "none" }}
        />
      </label>

      <p
        className="text-muted text-center mt-2"
        style={{ fontSize: "0.85rem" }}
      >
        Supported formats: doc, docx, rtf, pdf, up to 2MB
      </p>
    </div>
  );
};

export default ResumeSection;
