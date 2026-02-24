import React, { useState, useRef, useEffect } from "react";
import { Avatar, Badge } from "@mui/material";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import "./Dashboard.css";

const Dashboard = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const notifications = [
    { id: 1, text: "Shreya requested mentorship", time: "2 hrs ago" },
    { id: 2, text: "New alumni event announced", time: "5 hrs ago" },
    { id: 3, text: "Your profile reached 80% completion", time: "1 day ago" },
  ];

  return (
    <div className="alumni-dashboard">

      {/* ================= TOP NAV ================= */}
      <div className="topbar">
        <div className="brand">AlumniConnect</div>

        <input
          type="text"
          placeholder="Search alumni, jobs, events..."
          className="search-bar"
        />

        <div className="top-icons" ref={dropdownRef}>
          
          {/* 🔔 Notification Icon with Badge */}
          <div
            className="notification-wrapper"
            onClick={() => setShowNotifications(!showNotifications)}
          >
            <Badge badgeContent={notifications.length} color="error">
              <NotificationsNoneIcon className="nav-icon" />
            </Badge>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="notification-dropdown">
                <h4>Notifications</h4>
                {notifications.map((note) => (
                  <div key={note.id} className="notification-item">
                    <p>{note.text}</p>
                    <small>{note.time}</small>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 💬 Chat Icon */}
          <ChatBubbleOutlineIcon className="nav-icon" />

          {/* Avatar */}
        </div>
      </div>

      {/* ================= MAIN GRID ================= */}
      <div className="dashboard-grid">

        {/* ===== LEFT PANEL ===== */}
        <div className="left-panel">
          <div className="profile-card">
            <Avatar className="profile-avatar">A</Avatar>
            <h3>Arun Kumar</h3>
            <p>B.Tech CSE • 2018</p>
            <p className="company">Senior Developer at TCS</p>

            <div className="completion">
              <span>Profile Completion</span>
              <div className="progress-bar">
                <div className="progress-fill"></div>
              </div>
              <small>80% Completed</small>
            </div>
          </div>

          <div className="impact-card">
            <h4>Alumni Impact</h4>
            <div className="impact-stats">
              <div>
                <h3>15</h3>
                <p>Students Mentored</p>
              </div>
              <div>
                <h3>4</h3>
                <p>Jobs Posted</p>
              </div>
              <div>
                <h3>2</h3>
                <p>Events Hosted</p>
              </div>
            </div>
          </div>
        </div>

        {/* ===== CENTER PANEL ===== */}
        <div className="center-panel">
          <div className="quick-actions">
            <button>Offer Mentorship</button>
            <button>Post a Job</button>
            <button>Share Update</button>
          </div>

          <div className="activity-card">
            <h4>Recent Activity</h4>

            <div className="activity-item">
              <Avatar>S</Avatar>
              <div>
                <p><strong>Shreya</strong> requested mentorship</p>
                <small>2 hours ago</small>
              </div>
            </div>

            <div className="activity-item">
              <Avatar>R</Avatar>
              <div>
                <p>You posted a job opportunity at TCS</p>
                <small>1 day ago</small>
              </div>
            </div>
          </div>

          <div className="session-card">
            <h4>Upcoming Mentorship Sessions</h4>
            <p>📅 March 20 - Resume Review</p>
            <p>📅 March 25 - Mock Interview</p>
          </div>
        </div>

        {/* ===== RIGHT PANEL ===== */}
        <div className="right-panel">
          <div className="events-card">
            <h4>Upcoming Alumni Events</h4>
            <p>🎓 Annual Alumni Meet - April 10</p>
            <p>💼 Career Networking Day - May 2</p>
          </div>

          <div className="announcement-card">
            <h4>University Announcements</h4>
            <p>New Innovation Lab launched</p>
            <p>Scholarship Fundraising Drive</p>
          </div>

          <div className="suggestions-card">
            <h4>Connect with Alumni</h4>
            <div className="suggestion-item">
              <Avatar>M</Avatar>
              <span>Meena • 2018 CSE</span>
            </div>
            <div className="suggestion-item">
              <Avatar>K</Avatar>
              <span>Karthik • 2017 IT</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;