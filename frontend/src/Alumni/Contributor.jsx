import React from "react";
import { useNavigate } from "react-router-dom";
import "./MentorshipHistory.css";

const Contributor = () => {
  const navigate = useNavigate();

  const contributions = [
    { id: 1, title: "Donated ₹10,000", date: "Feb 2026" },
    { id: 2, title: "Guest Lecture on React", date: "Jan 2026" },
    { id: 3, title: "Sponsored Tech Event", date: "Dec 2025" },
  ];

  return (
    <div className="mentor-dashboard">
      <h1>Contributor Dashboard</h1>

      {contributions.map((c) => (
        <div key={c.id} className="session-card">
          <p><strong>Contribution:</strong> {c.title}</p>
          <p><strong>Date:</strong> {c.date}</p>

          <button onClick={() => navigate("/")}>
            View Details
          </button>
        </div>
      ))}
    </div>
  );
};

export default Contributor;

