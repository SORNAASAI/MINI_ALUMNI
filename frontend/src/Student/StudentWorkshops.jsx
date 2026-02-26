import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/gradlink-dark.png";

const StudentWorkshops = () => {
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

  // 🔹 Dummy Workshop Data (Later fetch from backend)
  const [workshops, setWorkshops] = useState([
    {
      id: 1,
      title: "Resume Building Masterclass",
      conductedBy: "Arun Kumar (TCS)",
      date: "March 25, 2026",
      mode: "Online",
      status: "UPCOMING",
      registered: false,
    },
    {
      id: 2,
      title: "Crack Technical Interviews",
      conductedBy: "Meena S (Infosys)",
      date: "March 10, 2026",
      mode: "Offline",
      status: "PAST",
      registered: true,
    },
  ]);

  const handleRegister = (id) => {
    const updated = workshops.map((ws) =>
      ws.id === id ? { ...ws, registered: true } : ws
    );
    setWorkshops(updated);
    alert("Workshop Registered Successfully!");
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
          Student Workshops
        </h2>

        {/* ================= UPCOMING WORKSHOPS ================= */}
        <h3 style={{ color: colors.secondary, marginBottom: "15px" }}>
          Upcoming Workshops
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "20px",
            marginBottom: "40px",
          }}
        >
          {workshops
            .filter((ws) => ws.status === "UPCOMING")
            .map((ws) => (
              <div
                key={ws.id}
                style={{
                  background: colors.card,
                  padding: "20px",
                  borderRadius: "12px",
                  border: `1px solid ${colors.border}`,
                  boxShadow: "0 5px 18px rgba(6,30,41,0.05)",
                }}
              >
                <h4 style={{ marginBottom: "8px" }}>{ws.title}</h4>

                <p style={{ fontSize: "14px", color: colors.textLight }}>
                  Conducted by: {ws.conductedBy}
                </p>

                <p style={{ fontSize: "14px" }}>
                  📅 {ws.date} | {ws.mode}
                </p>

                {ws.registered ? (
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "10px",
                      padding: "6px 12px",
                      backgroundColor: "#10B981",
                      color: "#fff",
                      borderRadius: "20px",
                      fontSize: "12px",
                    }}
                  >
                    Registered
                  </span>
                ) : (
                  <button
                    onClick={() => handleRegister(ws.id)}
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
                    Register
                  </button>
                )}
              </div>
            ))}
        </div>

        {/* ================= REGISTERED WORKSHOPS ================= */}
        <h3 style={{ color: colors.secondary, marginBottom: "15px" }}>
          My Registered Workshops
        </h3>

        <div style={{ display: "grid", gap: "15px" }}>
          {workshops
            .filter((ws) => ws.registered)
            .map((ws) => (
              <div
                key={ws.id}
                style={{
                  background: colors.card,
                  padding: "15px",
                  borderRadius: "10px",
                  border: `1px solid ${colors.border}`,
                }}
              >
                <strong>{ws.title}</strong>
                <p style={{ fontSize: "14px", color: colors.textLight }}>
                  {ws.date} | {ws.mode}
                </p>
              </div>
            ))}

          {workshops.filter((ws) => ws.registered).length === 0 && (
            <p style={{ color: colors.textLight }}>
              You have not registered for any workshops yet.
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default StudentWorkshops;