import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/gradlink-dark.png";

const MyMentorship = () => {
  const navigate = useNavigate();

  const colors = {
    primary: "#041822",
    secondary: "#1D546D",
    accent: "#5F9598",
    background: "#F3F4F4",
    card: "#FFFFFF",
    border: "#E5E7EB",
    textLight: "#6B7280",
  };

  const container = {
    maxWidth: "1100px",
    margin: "0 auto",
    padding: "0 24px",
  };

  // 🔹 Dummy Data (Later connect to backend)
  const [mentorships, setMentorships] = useState([
    {
      id: 1,
      area: "Resume Review",
      mode: "Online",
      status: "ALUMNI_ACCEPTED",
      assignedAlumni: "Arun Kumar",
      sessionDate: "March 28, 2026 - 5:00 PM",
    },
    {
      id: 2,
      area: "Mock Interview",
      mode: "Offline",
      status: "FACULTY_APPROVED",
      assignedAlumni: "Meena S",
      sessionDate: null,
    },
    {
      id: 3,
      area: "Career Guidance",
      mode: "Online",
      status: "SUBMITTED",
      assignedAlumni: null,
      sessionDate: null,
    },
  ]);

  const cancelRequest = (id) => {
    const updated = mentorships.filter((item) => item.id !== id);
    setMentorships(updated);
  };

  const markCompleted = (id) => {
    const updated = mentorships.map((item) =>
      item.id === id ? { ...item, status: "COMPLETED" } : item
    );
    setMentorships(updated);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "SUBMITTED":
        return "#F59E0B";
      case "FACULTY_APPROVED":
        return "#3B82F6";
      case "ALUMNI_ACCEPTED":
        return "#10B981";
      case "COMPLETED":
        return "#6B7280";
      case "REJECTED_BY_FACULTY":
      case "ALUMNI_REJECTED":
        return "#EF4444";
      default:
        return "#6B7280";
    }
  };

  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        background: colors.background,
        minHeight: "100vh",
      }}
    >
      {/* ================= HEADER ================= */}
      <header style={{ background: colors.primary }}>
        <div
          style={{
            ...container,
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            onClick={() => navigate("/student-dashboard")}
            style={{ cursor: "pointer" }}
          >
            <img src={logo} alt="GradLink" style={{ height: "48px" }} />
          </div>

          <span
            style={{ cursor: "pointer", color: "#E2E8F0" }}
            onClick={() => navigate("/student-dashboard")}
          >
            Back to Dashboard
          </span>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main style={{ ...container, padding: "40px 0" }}>
        <h2 style={{ color: colors.primary, marginBottom: "25px" }}>
          My Mentorship Sessions
        </h2>

        <div style={{ display: "grid", gap: "20px" }}>
          {mentorships.map((item) => (
            <div
              key={item.id}
              style={{
                background: colors.card,
                padding: "20px",
                borderRadius: "12px",
                border: `1px solid ${colors.border}`,
                boxShadow: "0 5px 18px rgba(6,30,41,0.05)",
              }}
            >
              <h4>{item.area}</h4>
              <p style={{ color: colors.textLight, fontSize: "14px" }}>
                Mode: {item.mode}
              </p>

              {item.assignedAlumni && (
                <p style={{ fontSize: "14px" }}>
                  Mentor: <strong>{item.assignedAlumni}</strong>
                </p>
              )}

              {item.sessionDate && (
                <p style={{ fontSize: "14px" }}>
                  📅 {item.sessionDate}
                </p>
              )}

              <span
                style={{
                  marginTop: "10px",
                  display: "inline-block",
                  padding: "6px 12px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  fontWeight: "600",
                  backgroundColor: getStatusColor(item.status),
                  color: "#fff",
                }}
              >
                {item.status}
              </span>

              <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
                {item.status === "SUBMITTED" && (
                  <button
                    onClick={() => cancelRequest(item.id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: "#EF4444",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Cancel Request
                  </button>
                )}

                {item.status === "ALUMNI_ACCEPTED" && (
                  <button
                    onClick={() => markCompleted(item.id)}
                    style={{
                      padding: "6px 12px",
                      backgroundColor: colors.secondary,
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Mark as Completed
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {mentorships.length === 0 && (
          <p style={{ marginTop: "20px", color: colors.textLight }}>
            No mentorship requests found.
          </p>
        )}
      </main>
    </div>
  );
};

export default MyMentorship;