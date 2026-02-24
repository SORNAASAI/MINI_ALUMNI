import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/gradlink-light.png";
const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "",
  });

  // 🔥 Forgot Password States
  const [showForgot, setShowForgot] = useState(false);
  const [forgotStep, setForgotStep] = useState(1);
  const [resetData, setResetData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleResetChange = (e) => {
    setResetData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!formData.email || !formData.password || !formData.role) {
    alert("Please fill all login fields.");
    return;
  }

  // Role-based dashboard navigation
  if (formData.role === "Faculty") {
    navigate("/faculty-dashboard");
  } else if (formData.role === "Admin") {
    navigate("/admin-dashboard"); // optional (create later)
  } else if (formData.role === "Alumni") {
    navigate("/alumni-dashboard"); // optional
  } else if (formData.role === "Student") {
    navigate("/student-dashboard"); // optional
  } else {
    navigate("/");
  }
};
  const handleVerifyEmail = () => {
    if (!resetData.email) {
      alert("Please enter your registered email.");
      return;
    }
    setForgotStep(2);
  };

  const handleResetPassword = () => {
    if (!resetData.newPassword || !resetData.confirmPassword) {
      alert("Please fill all password fields.");
      return;
    }

    if (resetData.newPassword !== resetData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    alert("Password reset successful!");
    setShowForgot(false);
    setForgotStep(1);
    setResetData({ email: "", newPassword: "", confirmPassword: "" });
  };

  const container = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  };

  const fieldGroup = {
    marginBottom: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  };

  const labelStyle = {
    fontWeight: "600",
    color: "#1B3A52",
    fontSize: "14px",
  };

  const inputStyle = {
    width: "100%",
    height: "46px",
    padding: "0 14px",
    borderRadius: "10px",
    border: "1px solid #d1d5db",
    fontSize: "15px",
    outline: "none",
    backgroundColor: "#ffffff",
    boxSizing: "border-box",
    transition: "all 0.25s ease",
  };

  const selectStyle = {
    ...inputStyle,
    cursor: "pointer",
    appearance: "none",
  };

  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        background: "#F4F7FA",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* 🔥 BLUR BACKGROUND WHEN MODAL OPEN */}
      {showForgot && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.25)",
            backdropFilter: "blur(6px)",
            zIndex: 50,
          }}
        />
      )}

      {/* ================= HEADER ================= */}
     {/* Header (SAME AS SIGNUP) */}
<header
  style={{
    width: "100%",
    padding: "14px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.85)",
    backdropFilter: "blur(6px)",
    boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
  }}
>
  {/* LOGO */}
  <div
    onClick={() => navigate("/")}
    style={{
      display: "flex",
      alignItems: "center",
      cursor: "pointer",
      transition: "transform 0.3s ease",
    }}
    onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
    onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
  >
    <img
      src={logo}
      alt="Gradlink"
      style={{
        height: "43px",            // SAME as signup
        width: "auto",
        objectFit: "contain",
        transform: "scale(1.6)",   // SAME scaling
        transformOrigin: "left center",
      }}
    />
  </div>

  {/* NAV */}
  <div style={{ display: "flex", gap: "30px", fontWeight: 500 }}>
    <span onClick={() => navigate("/about")} style={{ cursor: "pointer" }}>
      About
    </span>
    <span onClick={() => navigate("/contact")} style={{ cursor: "pointer" }}>
      Contact
    </span>
    <span
      onClick={() => navigate("/login")}
      style={{ cursor: "pointer", color: "#1B3A52", fontWeight: 600 }}
    >
      Login
    </span>
  </div>
</header>

      {/* ================= MAIN SECTION ================= */}
      <section
        style={{
          ...container,
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "40px",
          alignItems: "center",
        }}
      >
        {/* LEFT IMAGE */}
        <div
          style={{
            position: "relative",
            height: "420px",
            borderRadius: "16px",
            overflow: "hidden",
            boxShadow: "0 18px 40px rgba(0,0,0,0.12)",
          }}
        >
          <img
            src="https://plus.unsplash.com/premium_photo-1683887034146-c79058dbdcb1?q=80&w=2069&auto=format&fit=crop"
            alt="Alumni Network"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              animation: "zoomFloat 12s ease-in-out infinite",
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: "20px",
              left: "20px",
              right: "20px",
              color: "white",
              background: "rgba(15,42,63,0.75)",
              padding: "16px",
              borderRadius: "12px",
              backdropFilter: "blur(6px)",
            }}
          >
            <h2 style={{ marginBottom: "6px", fontSize: "22px" }}>
              Welcome to GradLink AMS
            </h2>
            <p style={{ fontSize: "14px", lineHeight: "1.5" }}>
              A centralized Alumni Management System for networking, mentorship,
              events, and institutional engagement.
            </p>
          </div>
        </div>

        {/* RIGHT LOGIN CARD */}
        <div
          style={{
            background: "white",
            padding: "28px 30px",
            borderRadius: "16px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
            width: "100%",
            maxWidth: "420px",
            margin: "0 auto",
            zIndex: 1,
          }}
        >
          <h2
            style={{
              color: "#1B3A52",
              marginBottom: "4px",
              textAlign: "center",
            }}
          >
            AMS Login Portal
          </h2>

          <p
            style={{
              color: "#6b7280",
              textAlign: "center",
              marginBottom: "18px",
              fontSize: "14px",
            }}
          >
            Sign in to access your Alumni Dashboard
          </p>

          <form onSubmit={handleSubmit}>
            {/* EMAIL */}
            <div style={fieldGroup}>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter institutional email"
                value={formData.email}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>

            {/* PASSWORD */}
            <div style={fieldGroup}>
              <label style={labelStyle}>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                style={inputStyle}
              />
            </div>

            {/* ROLE */}
            <div style={fieldGroup}>
              <label style={labelStyle}>Login Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                style={selectStyle}
              >
                <option value="">Select Role</option>
                <option value="Admin">Admin</option>
                <option value="Faculty">Faculty</option>
                <option value="Alumni">Alumni</option>
                <option value="Student">Student</option>
              </select>
            </div>

            {/* FORGOT PASSWORD */}
            <div
              onClick={() => setShowForgot(true)}
              style={{
                textAlign: "right",
                marginBottom: "14px",
                fontSize: "13px",
                cursor: "pointer",
                color: "#1B3A52",
                fontWeight: "500",
              }}
            >
              Forgot Password?
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              style={{
                width: "100%",
                backgroundColor: "#1B3A52",
                color: "white",
                padding: "12px",
                border: "none",
                borderRadius: "10px",
                fontWeight: "600",
                fontSize: "15px",
                cursor: "pointer",
              }}
            >
              Login to AMS
            </button>

            {/* DON'T HAVE ACCOUNT (Hidden for Admin) */}
            {formData.role !== "Admin" && (
              <p
                style={{
                  textAlign: "center",
                  fontSize: "13.5px",
                  color: "#555",
                  marginTop: "12px",
                  marginBottom: "0px",
                }}
              >
                Don’t have an account?{" "}
                <span
                  onClick={() => navigate("/register")}
                  style={{
                    color: "#1B3A52",
                    fontWeight: "600",
                    cursor: "pointer",
                  }}
                >
                  Create Account
                </span>
              </p>
            )}
          </form>
        </div>
      </section>

      {/* 🔥 FORGOT PASSWORD POPUP CARD */}
      {showForgot && (
        <div
          style={{
            position: "fixed",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "white",
            padding: "28px",
            borderRadius: "16px",
            width: "380px",
            boxShadow: "0 25px 60px rgba(0,0,0,0.3)",
            zIndex: 60,
          }}
        >
          <h3 style={{ color: "#1B3A52", marginBottom: "10px" }}>
            Reset Password
          </h3>

          {forgotStep === 1 && (
            <>
              <div style={fieldGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={resetData.email}
                  onChange={handleResetChange}
                  style={inputStyle}
                />
              </div>

              <button
                onClick={handleVerifyEmail}
                style={{
                  width: "100%",
                  backgroundColor: "#1B3A52",
                  color: "white",
                  padding: "12px",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Verify Email
              </button>
            </>
          )}

          {forgotStep === 2 && (
            <>
              <div style={fieldGroup}>
                <label style={labelStyle}>New Password</label>
                <input
                  type="password"
                  name="newPassword"
                  placeholder="Enter new password"
                  value={resetData.newPassword}
                  onChange={handleResetChange}
                  style={inputStyle}
                />
              </div>

              <div style={fieldGroup}>
                <label style={labelStyle}>Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm new password"
                  value={resetData.confirmPassword}
                  onChange={handleResetChange}
                  style={inputStyle}
                />
              </div>

              <button
                onClick={handleResetPassword}
                style={{
                  width: "100%",
                  backgroundColor: "#1B3A52",
                  color: "white",
                  padding: "12px",
                  border: "none",
                  borderRadius: "10px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Reset Password
              </button>
            </>
          )}

          <button
            onClick={() => {
              setShowForgot(false);
              setForgotStep(1);
            }}
            style={{
              width: "100%",
              marginTop: "10px",
              padding: "10px",
              borderRadius: "10px",
              border: "1px solid #d1d5db",
              background: "white",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
        </div>
      )}

      <style>
        {`
          @keyframes zoomFloat {
            0% { transform: scale(1) translateY(0px); }
            50% { transform: scale(1.04) translateY(-6px); }
            100% { transform: scale(1) translateY(0px); }
          }
        `}
      </style>
    </div>
  );
};

export default Login;