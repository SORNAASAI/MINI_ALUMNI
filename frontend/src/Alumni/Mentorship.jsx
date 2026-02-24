/*import React, { useState } from "react";
import "./Mentorship.css";

function Mentorship() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [requests, setRequests] = useState([
    {
      id: 1,
      student: "Arjun Kumar",
      department: "CSE",
      message: "Need guidance in Data Science.",
      status: "Pending",
    },
    {
      id: 2,
      student: "Priya Sharma",
      department: "IT",
      message: "Help with AWS certification.",
      status: "Accepted",
    },
    {
      id: 3,
      student: "Rohit Das",
      department: "ECE",
      message: "Interested in Software Development.",
      status: "Rejected",
    },
  ]);

  const updateStatus = (id, newStatus) => {
    const updated = requests.map((req) =>
      req.id === id ? { ...req, status: newStatus } : req
    );
    setRequests(updated);
  };

  // Apply Search + Filter
  const filteredRequests = requests.filter((req) => {
    const matchesSearch = req.student
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || req.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="mentorship-container">
      <h2>Mentorship Requests</h2>

     
      <div className="filter-section">
        <input
          type="text"
          placeholder="Search by student name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <div className="mentorship-table">
        {filteredRequests.length === 0 ? (
          <p>No mentorship requests found.</p>
        ) : (
          filteredRequests.map((req) => (
            <div key={req.id} className="mentorship-card">
              <div className="mentorship-info">
                <h3>{req.student}</h3>
                <p><strong>Department:</strong> {req.department}</p>
                <p><strong>Message:</strong> {req.message}</p>
                <span className={`status ${req.status.toLowerCase()}`}>
                  {req.status}
                </span>
              </div>

              {req.status === "Pending" && (
                <div className="mentorship-actions">
                  <button
                    className="accept-btn"
                    onClick={() => updateStatus(req.id, "Accepted")}
                  >
                    Accept
                  </button>
                  <button
                    className="reject-btn"
                    onClick={() => updateStatus(req.id, "Rejected")}
                  >
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Mentorship;*/
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Mentorship.css";

const Mentorship = () => {
  /* ---------- DUMMY INCOMING STUDENT REQUESTS ---------- */
  const [requests, setRequests] = useState([
    {
      id: 1,
      studentName: "Riya Patel",
      topic: "Frontend Career Guidance",
      message: "I need help preparing for React interviews.",
      status: "Pending",
    },
    {
      id: 2,
      studentName: "Karthik S",
      topic: "Data Science Roadmap",
      message: "Please guide me on projects and internships.",
      status: "Pending",
    },
  ]);

  /* ---------- ACTIVE SESSIONS ---------- */
  const [activeSessions, setActiveSessions] = useState([]);
const navigate = useNavigate();

  /* ---------- ACCEPT REQUEST ---------- */
  const handleAccept = (req) => {
    // Remove from pending list
    setRequests(requests.filter((r) => r.id !== req.id));

    // Add to active sessions
    setActiveSessions([
      ...activeSessions,
      {
        id: req.id,
        studentName: req.studentName,
        topic: req.topic,
        date: "15 Mar 2026",
        meetingLink: "#",
      },
    ]);
  };

  /* ---------- REJECT REQUEST ---------- */
  const handleReject = (req) => {
    setRequests(requests.filter((r) => r.id !== req.id));
  };

  /* ---------- MARK SESSION COMPLETE ---------- */
  const completeSession = (sessionId) => {
    setActiveSessions(activeSessions.filter((s) => s.id !== sessionId));
  };

  return (
    <div className="mentorship-container">
      <h1 className="mentorship-title">Mentorship Management</h1>

      {/* ---------- INCOMING REQUESTS ---------- */}
      <h2 className="section-title">Student Requests</h2>

      <div className="list">
        {requests.length === 0 && <p>No pending requests.</p>}

        {requests.map((req) => (
          <div key={req.id} className="list-item">
            <div>
              <strong>{req.studentName}</strong>
              <p className="request-topic">{req.topic}</p>
              <p className="request-message">{req.message}</p>
            </div>

            <div className="action-buttons">
              <button
                className="success-btn"
                onClick={() => handleAccept(req)}
              >
                Accept
              </button>

              <button
                className="secondary-btn"
                onClick={() => handleReject(req)}
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ---------- ACTIVE SESSIONS ---------- */}
      <h2 className="section-title">Active Mentorship Sessions</h2>

      <div className="list">
        {activeSessions.length === 0 && <p>No active sessions.</p>}

        {activeSessions.map((session) => (
          <div key={session.id} className="list-item">
            <div>
              <strong>{session.studentName}</strong>
              <p className="request-topic">{session.topic}</p>
              <p className="session-date">Date: {session.date}</p>
            </div>

            <div className="action-buttons">
             <button
  className="primary-btn"
  onClick={() => navigate("/alumni/mentoring-session")}
>
  Join
</button>


              <button
                className="secondary-btn"
                onClick={() => completeSession(session.id)}
              >
                Complete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mentorship;
