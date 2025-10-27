import React, { useContext } from "react";
import { jobContext } from "../App";
import { FiBookmark } from "../assets/icons/vander";

export default function SaveButton({ job }) {
  const { favJobs, toggleFav } = useContext(jobContext);

  const id = job?._id ?? job?.id;
  const isSaved = favJobs.some(f => (f._id ?? f.id) === id);

  const handleClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFav(job);
  };

  return (
    <button
      key={isSaved ? "saved-" + id : "unsaved-" + id}   // 👈 force re-render when state changes
      type="button"
      onClick={handleClick}
      title={isSaved ? "Remove from saved" : "Save job"}
      className={
        "btn btn-sm btn-icon btn-pills " +
        (isSaved ? "btn-primary" : "btn-soft-primary") +
        " bookmark"
      }
    >
      <FiBookmark className="icons" />
    </button>
  );
}
