import React, { useState } from "react";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { Badge } from "@mui/material";
import "./Navbar.css";

function Navbar({ setMenuOpen }) {

  const [notifications, setNotifications] = useState(3); // example count

  return (
    <div className="navbar">

      {/* Menu Button */}
      <button
        className="menu-btn"
        onClick={() => setMenuOpen(true)}
      >
        ☰
      </button>

      {/* Right Side Icons */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>

        {/* 🔔 Notification Icon */}
        <div className="notification-wrapper">
          <Badge badgeContent={notifications} color="error">
            <NotificationsIcon className="nav-icon" />
          </Badge>
        </div>

       

      </div>
    </div>
  );
}

export default Navbar;

