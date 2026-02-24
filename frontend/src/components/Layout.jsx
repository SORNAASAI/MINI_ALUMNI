import React, { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div className="main-content">
        <Navbar setMenuOpen={setMenuOpen} />
        <div className="page-content">
          {children}
        </div>
      </div>
    </>
  );
}

export default Layout;
