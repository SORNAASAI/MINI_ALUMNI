import React from "react";
import { useNavigate } from "react-router-dom";
import "./MentorshipHistory.css";

const ActiveAlumni = () => {
  const navigate = useNavigate();

  const activities = [
    { id: 1, title: "Logged in 25 times", date: "Feb 2026" },
    { id: 2, title: "Attended Alumni Meet", date: "Jan 2026" },
    { id: 3, title: "Posted community update", date: "Dec 2025" },
  ];

  return (
    <div className="mentor-dashboard">
      <h1>Active Alumni Dashboard</h1>

      {activities.map((a) => (
        <div key={a.id} className="session-card">
          <p><strong>Activity:</strong> {a.title}</p>
          <p><strong>Date:</strong> {a.date}</p>

          <button onClick={() => navigate("/")}>
            View Details
          </button>
        </div>
      ))}
    </div>
  );
};

export default ActiveAlumni;

