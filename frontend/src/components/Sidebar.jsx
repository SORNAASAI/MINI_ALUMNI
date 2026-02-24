import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ menuOpen, setMenuOpen }) {
  return (
    <>
      {/* Overlay */}
      {menuOpen && (
        <div
          className="overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`sidebar ${menuOpen ? "active" : ""}`}>
        <h2 className="logo">Alumni Portal</h2>

        <ul>
          <li>
            <NavLink to="/alumni-dashboard" onClick={() => setMenuOpen(false)}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/alumni-profile" onClick={() => setMenuOpen(false)}>
              Profile
            </NavLink>
          </li>
          <li>
            <NavLink to="/alumni-career" onClick={() => setMenuOpen(false)}>
              Career Timeline
            </NavLink>
          </li>
          <li>
            <NavLink to="/alumni-mentorship" onClick={() => setMenuOpen(false)}>
              Mentorship
            </NavLink>
          </li>
          <li>
            <NavLink to="/alumni-badges" onClick={() => setMenuOpen(false)}>
              Badges
            </NavLink>
          </li>
          <li>
            <NavLink to="/alumni-post" onClick={() => setMenuOpen(false)}>
              Posts
            </NavLink>
          </li>
          <li>
            <NavLink to="/directory"onClick={() => setMenuOpen(false)}>Alumni Directory</NavLink>

          </li>
        </ul>
      </div>
    </>
  );
}

export default Sidebar;