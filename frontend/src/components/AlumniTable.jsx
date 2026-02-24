import React from "react";

const AlumniTable = ({
  filteredAlumni,
  styles,
  colors,
  requests,
  handleConnect,
  setSelectedAlumni,
}) => {
  return (
    <div style={styles.card}>
      {/* Table Header */}
      <div
        style={{
          ...styles.tableGrid,
          background: "#F1F5F9",
          fontWeight: "600",
          color: colors.secondary,
          fontSize: "14px",
        }}
      >
        <div>Name</div>
        <div>Company</div>
        <div>Domain</div>
        <div style={{ textAlign: "center" }}>Batch</div>
        <div style={{ textAlign: "center" }}>Mentorship</div>
        <div style={{ textAlign: "center" }}>Actions</div>
      </div>

      {filteredAlumni.map((a, index) => (
        <div
          key={a.id}
          style={{
            ...styles.tableGrid,
            borderTop: `1px solid ${colors.border}`,
            background: index % 2 === 0 ? "#FFFFFF" : "#FAFBFC",
          }}
        >
          <div style={{ fontWeight: 600 }}>{a.name}</div>
          <div style={{ color: colors.textLight }}>{a.company}</div>
          <div>{a.domain}</div>
          <div style={{ textAlign: "center", fontWeight: 500 }}>
            {a.batch}
          </div>

          <div style={{ textAlign: "center" }}>
            <span
              style={{
                padding: "6px 12px",
                borderRadius: "999px",
                fontSize: "12px",
                fontWeight: "600",
                background:
                  a.mentorship === "Available" ? "#DCFCE7" : "#FEE2E2",
                color:
                  a.mentorship === "Available"
                    ? colors.success
                    : colors.danger,
              }}
            >
              {a.mentorship}
            </span>
          </div>

          {/* ⭐ FIXED CONNECT BUTTON */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <button
              onClick={() => {
                setSelectedAlumni(a); // VERY IMPORTANT (opens chat box)
                handleConnect(a);
              }}
              style={{
                padding: "7px 14px",
                borderRadius: "8px",
                border: "none",
                color: "#fff",
                cursor: "pointer",
                fontWeight: "600",
                background:
                  requests[a.id] === "ACCEPTED"
                    ? colors.success
                    : requests[a.id] === "PENDING"
                    ? colors.warning
                    : colors.secondary,
              }}
            >
              {requests[a.id] === "ACCEPTED"
                ? "Chat"
                : requests[a.id] === "PENDING"
                ? "Pending"
                : "Connect"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AlumniTable;