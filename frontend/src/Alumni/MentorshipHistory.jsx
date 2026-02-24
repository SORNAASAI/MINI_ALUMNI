import React, { useEffect, useState } from "react";
import "./MentorshipHistory.css";

const MentorshipHistory = () => {
  const [sessions, setSessions] = useState([]);

  useEffect(() => {
    const storedSessions =
      JSON.parse(localStorage.getItem("completedMentorships")) || [];
    setSessions(storedSessions);
  }, []);

  const mentorUnlocked = sessions.length >= 3;

  return (
    <div className="history-container">
      <h1>Mentorship History</h1>

      {/* Mentor Badge Status */}
      <div className="mentor-status">
        {mentorUnlocked ? (
          <p className="unlocked">🎉 Mentor Badge Unlocked</p>
        ) : (
          <p className="locked">
            Complete {3 - sessions.length} more session(s) to unlock Mentor Badge
          </p>
        )}
      </div>

      {/* Session List */}
      {sessions.length === 0 ? (
        <p className="no-data">No completed mentorship sessions yet.</p>
      ) : (
        <div className="history-list">
          {sessions.map((s, i) => (
            <div key={i} className="history-card">
              <p><strong>Student:</strong> {s.student}</p>
              <p><strong>Topic:</strong> {s.topic}</p>
              <p><strong>Date:</strong> {s.date}</p>
              <p><strong>Rating:</strong> {"⭐".repeat(s.rating)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MentorshipHistory;
