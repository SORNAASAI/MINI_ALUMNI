import React from "react";
import { useParams } from "react-router-dom";
import { Avatar } from "@mui/material";
import "./PublicAlumniProfile.css";
import ConnectionButton from "./ConnectionButton";

const PublicAlumniProfile = () => {
  const { id } = useParams();

  // Dummy Data (Later replace with API call)
  const alumni = {
    1: {
      name: "Meena R",
      batch: "2018",
      department: "CSE",
      company: "Infosys",
      about:
        "Passionate software engineer with experience in full stack development and mentoring students.",
      location: "Bangalore, India",
    },
    2: {
      name: "Karthik S",
      batch: "2017",
      department: "IT",
      company: "TCS",
      about:
        "Experienced backend developer working on enterprise applications.",
      location: "Chennai, India",
    },
  };

  const user = alumni[id];

  if (!user) {
    return <div>Alumni Not Found</div>;
  }

  return (
    <div className="public-profile-container">

      {/* ===== Banner ===== */}
      <div className="profile-banner"></div>

      {/* ===== Profile Card ===== */}
      <div className="profile-card">
        <Avatar className="profile-avatar">
          {user.name.charAt(0)}
        </Avatar>

        <h2>{user.name}</h2>
        <p>{user.department} • {user.batch}</p>
        <p className="company">{user.company}</p>
        <p className="location">{user.location}</p>

        <div className="profile-buttons">
          <ConnectionButton />
          <button className="message-btn">Message</button>
        </div>
      </div>

      {/* ===== About Section ===== */}
      <div className="about-section">
        <h3>About</h3>
        <p>{user.about}</p>
      </div>

      {/* ===== Career Timeline Preview ===== */}
      <div className="career-section">
        <h3>Career Timeline</h3>
        <ul>
          <li>2022 - Senior Developer at {user.company}</li>
          <li>2020 - Software Engineer at ABC Corp</li>
          <li>2018 - Graduated from XYZ University</li>
        </ul>
      </div>

      {/* ===== Badges Section ===== */}
      <div className="badges-section">
        <h3>Badges</h3>
        <div className="badges">
          <span>🏅 Mentor</span>
          <span>🏆 Top Contributor</span>
        </div>
      </div>

    </div>
  );
};

export default PublicAlumniProfile;
