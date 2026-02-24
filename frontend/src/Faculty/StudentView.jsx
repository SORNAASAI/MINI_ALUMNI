import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import logo from "../assets/gradlink-dark.png"; // ✅ faculty dark theme logo
import {
  FiArrowLeft,
  FiUser,
  FiMail,
  FiBookOpen,
  FiTrendingUp,
  FiUsers,
} from "react-icons/fi";

const StudentView = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const colors = {
    primary: "#041822",
    secondary: "#1D546D",
    background: "#F4F6F8",
    card: "#FFFFFF",
    border: "#E5E7EB",
    textLight: "#64748B",
    textDark: "#0F172A",
    success: "#10B981",
    warning: "#F59E0B",
    danger: "#EF4444",
  };

  /* ====== ACADEMIC DATA (MORE CLEAR) ====== */
  const students = [
    {
      id: 1,
      name: "Arun Kumar",
      batch: "2022",
      department: "Computer Science",
      email: "arun@example.com",
      mentor: "Priya Sharma",
      cgpa: 8.7,
      attendance: 92,
      credits: 120,
      progress: 85,
      subjects: [
        { name: "Data Structures", marks: 88, grade: "A" },
        { name: "DBMS", marks: 91, grade: "A+" },
        { name: "Operating Systems", marks: 84, grade: "A" },
        { name: "Computer Networks", marks: 79, grade: "B+" },
      ],
    },
  ];

  const student = useMemo(() => {
    return students.find((s) => s.id === Number(id));
  }, [id]);

  if (!student) {
    return <div style={{ padding: 40 }}>Student Not Found</div>;
  }

  const getStatus = (progress) => {
    if (progress >= 80) return { label: "Excellent", color: colors.success };
    if (progress >= 60) return { label: "Good", color: colors.warning };
    return { label: "At Risk", color: colors.danger };
  };

  const status = getStatus(student.progress);

  return (
    <div
      style={{
        fontFamily: "Segoe UI, sans-serif",
        background: colors.background,
        minHeight: "100vh",
      }}
    >
      {/* ===== HEADER ===== */}
      <header
        style={{
          background: colors.primary,
          padding: "0 24px",
          height: "64px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
       <div
  onClick={() => navigate("/manage-students")}
  style={{
    display: "flex",
    alignItems: "center",
    cursor: "pointer",
  }}
>
  <img
    src={logo}
    alt="GradLink Logo"
    style={{
      height: "48px",
      objectFit: "contain",
    }}
  />
</div>

        
      </header>

      <div style={{ maxWidth: "1100px", margin: "30px auto", padding: "0 20px" }}>
        {/* ===== TITLE ===== */}
        <h1 style={{ marginBottom: "5px", color: colors.textDark }}>
          Student Academic Profile
        </h1>
        <p style={{ color: colors.textLight, marginBottom: "25px" }}>
          Detailed academic performance and student information
        </p>

        {/* ===== BASIC INFO ===== */}
        <Section title="Basic Information">
          <InfoRow icon={<FiUser />} label="Full Name" value={student.name} />
          <InfoRow icon={<FiMail />} label="Email" value={student.email} />
          <InfoRow icon={<FiBookOpen />} label="Department" value={student.department} />
          <InfoRow icon={<FiUsers />} label="Mentor" value={student.mentor} />
          <InfoRow label="Batch" value={student.batch} />
        </Section>

        {/* ===== ACADEMIC SUMMARY ===== */}
        <Section title="Academic Summary">
          <SummaryGrid>
            <SummaryCard label="CGPA" value={student.cgpa} />
            <SummaryCard label="Attendance" value={`${student.attendance}%`} />
            <SummaryCard label="Credits Earned" value={student.credits} />
            <SummaryCard
              label="Overall Progress"
              value={`${student.progress}% (${status.label})`}
              color={status.color}
            />
          </SummaryGrid>
        </Section>

        {/* ===== SUBJECT PERFORMANCE TABLE ===== */}
        <Section title="Subject-wise Performance">
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              background: "#fff",
            }}
          >
            <thead>
              <tr style={{ background: "#F1F5F9", textAlign: "left" }}>
                <th style={thStyle}>Subject</th>
                <th style={thStyle}>Marks</th>
                <th style={thStyle}>Grade</th>
              </tr>
            </thead>
            <tbody>
              {student.subjects.map((sub, index) => (
                <tr key={index} style={{ borderBottom: "1px solid #E5E7EB" }}>
                  <td style={tdStyle}>{sub.name}</td>
                  <td style={tdStyle}>{sub.marks}</td>
                  <td style={tdStyle}>{sub.grade}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        {/* ===== PROGRESS BAR ===== */}
        <Section title="Performance Progress">
          <div
            style={{
              height: "14px",
              width: "100%",
              background: "#E5E7EB",
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${student.progress}%`,
                height: "100%",
                background: status.color,
              }}
            />
          </div>
          <p style={{ marginTop: "8px", color: colors.textLight }}>
            Overall academic progress: {student.progress}%
          </p>
        </Section>
      </div>
    </div>
  );
};

/* ===== REUSABLE COMPONENTS ===== */

const Section = ({ title, children }) => (
  <div
    style={{
      background: "#fff",
      padding: "20px",
      marginBottom: "20px",
      borderRadius: "8px",
      border: "1px solid #E5E7EB",
    }}
  >
    <h2 style={{ marginBottom: "15px", fontSize: "18px" }}>{title}</h2>
    {children}
  </div>
);

const InfoRow = ({ icon, label, value }) => (
  <div style={{ display: "flex", marginBottom: "10px", gap: "10px" }}>
    {icon}
    <strong style={{ width: "160px" }}>{label}:</strong>
    <span>{value}</span>
  </div>
);

const SummaryGrid = ({ children }) => (
  <div
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "15px",
    }}
  >
    {children}
  </div>
);

const SummaryCard = ({ label, value, color = "#061E29" }) => (
  <div
    style={{
      padding: "16px",
      border: "1px solid #E5E7EB",
      borderRadius: "8px",
      background: "#F9FAFB",
    }}
  >
    <p style={{ margin: 0, color: "#64748B", fontSize: "13px" }}>{label}</p>
    <h3 style={{ margin: "5px 0 0 0", color }}>{value}</h3>
  </div>
);

const thStyle = { padding: "12px", fontWeight: 600 };
const tdStyle = { padding: "12px" };

export default StudentView;