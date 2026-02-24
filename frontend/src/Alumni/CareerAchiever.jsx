import React from "react";
import { useNavigate } from "react-router-dom";
import "./MentorshipHistory.css";

const CareerAchiever = () => {
  const navigate = useNavigate();

  const achievements = [
    { id: 1, title: "Promoted to Senior Software Engineer", date: "2026" },
    { id: 2, title: "Joined Google Bangalore", date: "2024" },
    { id: 3, title: "5+ Years Experience Completed", date: "2025" },
  ];

  return (
    <div className="mentor-dashboard">
      <h1>Career Achiever Dashboard</h1>

      {achievements.map((a) => (
        <div key={a.id} className="session-card">
          <p><strong>Achievement:</strong> {a.title}</p>
          <p><strong>Date:</strong> {a.date}</p>

          <button onClick={() => navigate("/")}>
            View Details
          </button>
        </div>
      ))}
    </div>
  );
};

export default CareerAchiever;

