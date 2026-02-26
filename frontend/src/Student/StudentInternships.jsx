import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/gradlink-dark.png";

const StudentInternships = () => {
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
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
  };

  // 🔹 Dummy Internship Data (Later fetch from backend)
  const [internships, setInternships] = useState([
    {
      id: 1,
      company: "TCS",
      role: "Frontend Developer Intern",
      duration: "3 Months",
      location: "Chennai",
      stipend: "₹15,000/month",
      applied: false,
      status: null,
    },
    {
      id: 2,
      company: "Infosys",
      role: "Cloud Intern",
      duration: "6 Months",
      location: "Bangalore",
      stipend: "₹20,000/month",
      applied: true,
      status: "SHORTLISTED",
    },
  ]);

  const handleApply = (id) => {
    const updated = internships.map((job) =>
      job.id === id
        ? { ...job, applied: true, status: "APPLIED" }
        : job
    );
    setInternships(updated);
    alert("Internship Application Submitted!");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "APPLIED":
        return "#3B82F6";
      case "SHORTLISTED":
        return "#10B981";
      case "REJECTED":
        return "#EF4444";
      case "SELECTED":
        return "#059669";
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
          Internship Opportunities
        </h2>

        {/* ================= AVAILABLE INTERNSHIPS ================= */}
        <h3 style={{ color: colors.secondary, marginBottom: "15px" }}>
          Available Internships
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {internships.map((job) => (
            <div
              key={job.id}
              style={{
                background: colors.card,
                padding: "20px",
                borderRadius: "12px",
                border: `1px solid ${colors.border}`,
                boxShadow: "0 5px 18px rgba(6,30,41,0.05)",
              }}
            >
              <h4 style={{ marginBottom: "8px" }}>{job.role}</h4>

              <p style={{ fontSize: "14px", color: colors.textLight }}>
                {job.company}
              </p>

              <p style={{ fontSize: "14px" }}>
                📍 {job.location}
              </p>

              <p style={{ fontSize: "14px" }}>
                ⏳ {job.duration}
              </p>

              <p style={{ fontSize: "14px" }}>
                💰 {job.stipend}
              </p>

              {job.applied ? (
                <span
                  style={{
                    display: "inline-block",
                    marginTop: "10px",
                    padding: "6px 12px",
                    backgroundColor: getStatusColor(job.status),
                    color: "#fff",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: "600",
                  }}
                >
                  {job.status}
                </span>
              ) : (
                <button
                  onClick={() => handleApply(job.id)}
                  style={{
                    marginTop: "10px",
                    padding: "8px 14px",
                    backgroundColor: colors.secondary,
                    color: "#fff",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Apply
                </button>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StudentInternships;