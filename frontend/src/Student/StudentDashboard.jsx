import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import logo from "../assets/gradlink-dark.png";
import { FiBell } from "react-icons/fi";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const [showLogout, setShowLogout] = useState(false);

  const [unreadMessages] = useState(2);
  const [notifications] = useState(4);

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
    maxWidth: "1250px",
    margin: "0 auto",
    padding: "0 24px",
  };

  const cardStyle = {
    background: colors.card,
    borderRadius: "12px",
    padding: "20px",
    boxShadow: "0 8px 22px rgba(6,30,41,0.08)",
    border: `1px solid ${colors.border}`,
  };

  const statCard = {
    ...cardStyle,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  };

  const actionCard = {
    ...cardStyle,
    cursor: "pointer",
    transition: "all 0.25s ease",
  };

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        background: colors.background,
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* ================= LOGOUT MODAL ================= */}
      <AnimatePresence>
        {showLogout && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(6,30,41,0.45)",
              backdropFilter: "blur(6px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 50,
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              style={{
                background: colors.card,
                padding: "28px",
                borderRadius: "12px",
                width: "340px",
                textAlign: "center",
              }}
            >
              <h3 style={{ color: colors.primary }}>Confirm Logout</h3>
              <p style={{ color: colors.textLight, fontSize: "14px" }}>
                You are about to logout from the Student Dashboard.
              </p>

              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button
                  onClick={() => setShowLogout(false)}
                  style={{
                    flex: 1,
                    padding: "10px",
                    borderRadius: "8px",
                    border: `1px solid ${colors.border}`,
                    background: "#fff",
                  }}
                >
                  Cancel
                </button>

                <button
                  onClick={handleLogout}
                  style={{
                    flex: 1,
                    padding: "10px",
                    borderRadius: "8px",
                    border: "none",
                    backgroundColor: colors.secondary,
                    color: "#fff",
                  }}
                >
                  Logout
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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

          <div style={{ display: "flex", alignItems: "center", gap: "26px", color: "#E2E8F0" }}>
            <span onClick={() => navigate("/alumni-list")} style={{ cursor: "pointer" }}>
              Alumni
            </span>

            <span onClick={() => navigate("/student-workshops")} style={{ cursor: "pointer" }}>
              Workshops
            </span>

            <div style={{ position: "relative", cursor: "pointer" }}>
              <FiBell size={22} color="#E2E8F0" />
              {notifications > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: "-6px",
                    right: "-6px",
                    background: "#EF4444",
                    color: "#fff",
                    fontSize: "10px",
                    borderRadius: "50%",
                    width: "18px",
                    height: "18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {notifications}
                </span>
              )}
            </div>

            <span
              onClick={() => setShowLogout(true)}
              style={{ cursor: "pointer", color: colors.accent }}
            >
              Logout
            </span>
          </div>
        </div>
      </header>

      {/* ================= MAIN ================= */}
      <main style={{ ...container, padding: "30px 0", flex: 1 }}>
        <div style={{ marginBottom: "25px" }}>
          <h2 style={{ color: colors.primary }}>Welcome, Student</h2>
          <p style={{ color: colors.textLight }}>
            Track mentorship, internships, and workshops.
          </p>
        </div>

        {/* ================= STATS ================= */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          {[
            { value: "2", label: "Mentorship Requests" },
            { value: "1", label: "Active Mentor" },
            { value: "3", label: "Registered Workshops" },
            { value: "4", label: "Internship Applications" },
          ].map((item, i) => (
            <div key={i} style={statCard}>
              <h3 style={{ color: colors.secondary }}>{item.value}</h3>
              <span style={{ color: colors.textLight }}>{item.label}</span>
            </div>
          ))}
        </div>

        {/* ================= ACTION CARDS ================= */}
        <h3 style={{ color: colors.primary, marginBottom: "15px" }}>
          Student Controls
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "22px",
          }}
        >
          {[
            { title: "View Alumni", desc: "Explore alumni profiles.", path: "/alumni-list" },
            { title: "Request Mentorship", desc: "Send mentorship request.", path: "/request-mentorship" },
            { title: "My Mentorship", desc: "Track your mentor sessions.", path: "/my-mentorship" },
            { title: "Workshops", desc: "Register for workshops.", path: "/student-workshops" },
            { title: "Internships", desc: "Apply for internships.", path: "/student-internships" },
            { title: "Student Profile", desc: "Update your profile.", path: "/student-profile" },
          ].map((card, index) => (
            <div
              key={index}
              style={actionCard}
              onClick={() => navigate(card.path)}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.border = `1px solid ${colors.accent}`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.border = `1px solid ${colors.border}`;
              }}
            >
              <h4 style={{ color: colors.secondary }}>{card.title}</h4>
              <p style={{ fontSize: "13px", color: colors.textLight }}>
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;