/*import React, { useState } from "react";
import { Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./AlumniDirectory.css";

const AlumniDirectory = () => {
  const navigate = useNavigate();

  // Dummy Data (Later connect to backend)
  const alumniData = [
    {
      id: 1,
      name: "Meena R",
      batch: "2018",
      department: "CSE",
      company: "Infosys",
    },
    {
      id: 2,
      name: "Karthik S",
      batch: "2017",
      department: "IT",
      company: "TCS",
    },
    {
      id: 3,
      name: "Rahul P",
      batch: "2019",
      department: "ECE",
      company: "Wipro",
    },
  ];

  const [search, setSearch] = useState("");
  const [batchFilter, setBatchFilter] = useState("");
  const [deptFilter, setDeptFilter] = useState("");

  const filteredAlumni = alumniData.filter((alumni) =>
    alumni.name.toLowerCase().includes(search.toLowerCase()) &&
    (batchFilter === "" || alumni.batch === batchFilter) &&
    (deptFilter === "" || alumni.department === deptFilter)
  );

  return (
    <div className="directory-container">

      <h2>Alumni Directory</h2>

      
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setBatchFilter(e.target.value)}>
          <option value="">All Batches</option>
          <option value="2017">2017</option>
          <option value="2018">2018</option>
          <option value="2019">2019</option>
        </select>

        <select onChange={(e) => setDeptFilter(e.target.value)}>
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
        </select>
      </div>

     
      <div className="alumni-grid">
        {filteredAlumni.map((alumni) => (
          <div className="alumni-card" key={alumni.id}>
            <Avatar className="alumni-avatar">
              {alumni.name.charAt(0)}
            </Avatar>

            <h3>{alumni.name}</h3>
            <p>{alumni.department} • {alumni.batch}</p>
            <p className="company">{alumni.company}</p>

            <div className="card-buttons">
              <button
                className="view-btn"
                onClick={() => navigate(`/alumni/${alumni.id}`)}
              >
                View Profile
              </button>

              <button className="connect-btn">
                Connect
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default AlumniDirectory;*/
import React, { useState } from "react";
import { Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./AlumniDirectory.css";

const AlumniDirectory = () => {
  const navigate = useNavigate();

  const alumniData = [
    { id: 1, name: "Meena R", batch: "2018", department: "CSE", company: "Infosys" },
    { id: 2, name: "Karthik S", batch: "2017", department: "IT", company: "TCS" },
    { id: 3, name: "Rahul P", batch: "2019", department: "ECE", company: "Wipro" },
  ];

  const [search, setSearch] = useState("");
  const [batchFilter, setBatchFilter] = useState("");
  const [deptFilter, setDeptFilter] = useState("");

  // 🔥 Connection State Object
  const [connections, setConnections] = useState({});

  const handleConnect = (id) => {
    setConnections((prev) => ({
      ...prev,
      [id]: "pending",
    }));
  };

  const handleCancel = (id) => {
    setConnections((prev) => ({
      ...prev,
      [id]: "none",
    }));
  };

  const handleAccept = (id) => {
    setConnections((prev) => ({
      ...prev,
      [id]: "connected",
    }));
  };

  const filteredAlumni = alumniData.filter(
    (alumni) =>
      alumni.name.toLowerCase().includes(search.toLowerCase()) &&
      (batchFilter === "" || alumni.batch === batchFilter) &&
      (deptFilter === "" || alumni.department === deptFilter)
  );

  const renderConnectButton = (id) => {
    const status = connections[id] || "none";

    if (status === "none") {
      return (
        <button className="connect-btn" onClick={() => handleConnect(id)}>
          Connect
        </button>
      );
    }

    if (status === "pending") {
      return (
        <button className="pending-btn" onClick={() => handleCancel(id)}>
          Pending ✓
        </button>
      );
    }

    if (status === "connected") {
      return (
        <button className="connected-btn">
          Connected ✓
        </button>
      );
    }
  };

  return (
    <div className="directory-container">
      <h2>Alumni Directory</h2>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setBatchFilter(e.target.value)}>
          <option value="">All Batches</option>
          <option value="2017">2017</option>
          <option value="2018">2018</option>
          <option value="2019">2019</option>
        </select>

        <select onChange={(e) => setDeptFilter(e.target.value)}>
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
        </select>
      </div>

      {/* Alumni Grid */}
      <div className="alumni-grid">
        {filteredAlumni.map((alumni) => (
          <div className="alumni-card" key={alumni.id}>
            <Avatar className="alumni-avatar">
              {alumni.name.charAt(0)}
            </Avatar>

            <h3>{alumni.name}</h3>
            <p>{alumni.department} • {alumni.batch}</p>
            <p className="company">{alumni.company}</p>

            <div className="card-buttons">
              <button
                className="view-btn"
                onClick={() => navigate(`/alumni/${alumni.id}`)}
              >
                View Profile
              </button>

              {renderConnectButton(alumni.id)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlumniDirectory;

