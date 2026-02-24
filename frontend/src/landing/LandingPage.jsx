import React from "react";
import logo from "../assets/gradlink-light.png";
import { useNavigate } from "react-router-dom";

const LandingPage = () => {
const navigate = useNavigate();

  const container = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px"
  };

  const navLink = {
    margin: "0 15px",
    cursor: "pointer",
    fontWeight: "500"
  };

  return (
    <div style={{ fontFamily: "Segoe UI, sans-serif", background: "#F4F7FA" }}>

      {/* ================= TOP CONTACT BAR ================= */}
      <div style={{
        backgroundColor: "#0F2A3F",
        color: "white",
        fontSize: "14px"
      }}>
        <div style={{
          ...container,
          display: "flex",
          justifyContent: "space-between",
          padding: "8px 0"
        }}>
          <div>📧 alumni@university.edu | 📞 +91 98765 43210</div>
          <div>LinkedIn | Twitter</div>
        </div>
      </div>

      {/* ================= MAIN HEADER ================= */}
      <div style={{
        backgroundColor: "white",
        boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        transition: "all 0.3s ease"
      }}>
        <div style={{
          ...container,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 0"
        }}>

          {/* LOGO */}
          {/* NEW GRADLINK LIGHT LOGO (NO TEXT) */}
{/* ===== BIG LOGO + SMALL HEADER (BEST FIX) ===== */}
<div
  onClick={() => navigate("/")}
  style={{
    display: "flex",
    alignItems: "center",
    cursor: "pointer"
  }}
>
  <img
    src={logo}
    alt="Gradlink"
    style={{
      height: "50px",   // 🔥 BIG logo
      width: "auto",    // keeps natural width (no squish)
      objectFit: "contain",
      transform: "scale(1.4)", // 🔥 visually bigger without increasing header
      transformOrigin: "left center"
    }}
  />
</div>
          {/* NAVIGATION */}
          {/* NAVIGATION */}
<div style={{ display: "flex", alignItems: "center", gap: "25px" }}>
  {[
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Alumni", path: "/alumni" },
    { name: "Events", path: "/events" },
    { name: "Mentorship", path: "/mentorship" },
    { name: "Contact", path: "/contact" }
  ].map((item, index) => (
    <div
      key={index}
      onClick={() => navigate(item.path)}
      style={{
        position: "relative",
        cursor: "pointer",
        fontWeight: "500",
        paddingBottom: "4px"
      }}
      onMouseEnter={e => {
        e.target.style.color = "#1B3A52";
        e.target.children[0].style.width = "100%";
      }}
      onMouseLeave={e => {
        e.target.style.color = "#333";
        e.target.children[0].style.width = "0%";
      }}
    >
      {item.name}
      <div style={{
        position: "absolute",
        left: 0,
        bottom: 0,
        height: "2px",
        width: "0%",
        backgroundColor: "#1B3A52",
        transition: "0.3s"
      }}></div>
    </div>
  ))}
</div>


          {/* BUTTONS */}
          <div>
           <button
  onClick={() => navigate("/login")}
  style={{
    padding: "8px 20px",
    borderRadius: "20px",
    border: "1px solid #1B3A52",
    background: "white",
    color: "#1B3A52",
    marginRight: "10px",
    cursor: "pointer",
    transition: "0.3s"
  }}
  onMouseEnter={e => {
    e.target.style.background = "#1B3A52";
    e.target.style.color = "white";
  }}
  onMouseLeave={e => {
    e.target.style.background = "white";
    e.target.style.color = "#1B3A52";
  }}
>
  Login
</button>

          <button
  onClick={() => navigate("/register")}  // 🔥 THIS LINE IS MISSING
  style={{
    padding: "8px 20px",
    borderRadius: "20px",
    border: "none",
    background: "#1B3A52",
    color: "white",
    cursor: "pointer",
    transition: "0.3s"
  }}
  onMouseEnter={e => e.target.style.opacity = "0.85"}
  onMouseLeave={e => e.target.style.opacity = "1"}
>
  Register
</button>
          </div>

        </div>
      </div>

      {/* ================= HERO SECTION ================= */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: "90vh",
        padding: "80px",
        background: "linear-gradient(135deg, #0F2A3F, #1B3A52)",
        position: "relative",
        overflow: "hidden",
        color: "white"
      }}>

        {/* Floating Gradient Circle */}
        <div style={{
          position: "absolute",
          top: "-100px",
          right: "-100px",
          width: "350px",
          height: "350px",
          background: "radial-gradient(circle, #F4A261, transparent 70%)",
          borderRadius: "50%",
          opacity: 0.4,
          animation: "float 6s ease-in-out infinite"
        }}></div>

        {/* LEFT SIDE */}
        <div style={{
          flex: 1,
          zIndex: 2,
          animation: "fadeInUp 1.2s ease forwards"
        }}>
          <h1 style={{
            fontSize: "60px",
            fontWeight: "800",
            lineHeight: "1.2",
            marginBottom: "20px"
          }}>
            Connect. <br />
            Inspire. <br />
            Grow.
          </h1>

          <p style={{
            fontSize: "18px",
            opacity: 0.9,
            marginBottom: "30px",
            maxWidth: "500px"
          }}>
            GRADLINK empowers alumni to stay connected,
            mentor future leaders, and build lifelong
            professional networks.
          </p>

          <div style={{ display: "flex", gap: "20px" }}>
            <button style={{
              padding: "14px 28px",
              borderRadius: "30px",
              border: "none",
              background: "#F4A261",
              color: "#0F2A3F",
              fontWeight: "700",
              cursor: "pointer",
              transition: "0.3s"
            }}
            onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
            >
              Join Now
            </button>

            <button style={{
              padding: "14px 28px",
              borderRadius: "30px",
              border: "2px solid white",
              background: "transparent",
              color: "white",
              fontWeight: "600",
              cursor: "pointer",
              transition: "0.3s"
            }}
            onMouseEnter={e => {
              e.target.style.background = "white";
              e.target.style.color = "#1B3A52";
            }}
            onMouseLeave={e => {
              e.target.style.background = "transparent";
              e.target.style.color = "white";
            }}
            >
              Explore Network
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          zIndex: 2,
          animation: "floatImage 5s ease-in-out infinite"
        }}>
          <div style={{
            width: "450px",
            height: "450px",
            borderRadius: "30px",
            overflow: "hidden",
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            boxShadow: "0 25px 60px rgba(0,0,0,0.4)",
            transform: "rotate(-5deg)",
            transition: "0.4s"
          }}
          onMouseEnter={e => e.currentTarget.style.transform = "rotate(0deg) scale(1.05)"}
          onMouseLeave={e => e.currentTarget.style.transform = "rotate(-5deg)"}
          >
            <img
              src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b"
              alt="Alumni"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover"
              }}
            />
          </div>
        </div>

      </div>

      {/* ================= ABOUT SECTION (RESTORED) ================= */}
      <div style={{ background: "white", padding: "80px 0" }}>
        <div style={{
          ...container,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "40px"
        }}>
          <div style={{ flex: 1, minWidth: "300px" }}>
            <h2 style={{ color: "#1B3A52", marginBottom: "20px" }}>
              About Our Alumni Community
            </h2>
            <p style={{ lineHeight: "1.8", color: "#555" }}>
              Our alumni network connects graduates across industries,
              enabling mentorship programs, career growth opportunities,
              fundraising initiatives, and institutional collaboration.
            </p>
          </div>

          <div style={{ flex: 1, minWidth: "300px" }}>
            <img
              src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4"
              alt="Alumni Meet"
              style={{ width: "100%", borderRadius: "12px" }}
            />
          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
      <div style={{
        backgroundColor: "#0F2A3F",
        color: "white",
        padding: "30px 0"
      }}>
        <div style={{ ...container, textAlign: "center" }}>
          © 2026 GRADLINK Alumni Portal | All Rights Reserved
        </div>
      </div>

      {/* KEYFRAMES */}
      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(25px); }
            100% { transform: translateY(0px); }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes floatImage {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>

    </div>
  );
};

export default LandingPage;
