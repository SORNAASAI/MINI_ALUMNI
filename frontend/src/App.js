/*import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import About from "./landing/About";
import Contact from "./landing/Contact";
import Login from "./Login-signup/Login";
import Signup from "./Login-signup/Signup";
import FacultyDashboard from "./Faculty/FacultyDashboard";
import ManageStudents from "./Faculty/ManageStudents";
import AlumniInteraction from "./Faculty/AlumniInteraction";
import ManageEvents from "./Faculty/ManageEvents";
import MentorshipPanel from "./Faculty/MentorshipPanel";
import FacultyProfile from "./Faculty/FacultyProfile";
import Inbox from "./Faculty/Inbox";
import Notifications from "./Faculty/Notifications";
import StudentView from "./Faculty/StudentView"; // 👈 Import StudentView
import LandingPage from "./landing/LandingPage";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} /> 
        <Route path="/manage-students" element={<ManageStudents />} />
          <Route path="/student/:id" element={<StudentView />} /> 

        <Route path="/alumni-interaction" element={<AlumniInteraction />} />
        <Route path="/manage-events" element={<ManageEvents />} />
        <Route path="/mentorship" element={<MentorshipPanel />} />
        <Route path="/faculty-profile" element={<FacultyProfile />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/notifications" element={<Notifications />} />
     </Routes>
    </Router>
  );
}

export default App;*/
import React, { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Layout
import Layout from "./components/Layout";

// 🔹 Landing Pages
import LandingPage from "./landing/LandingPage";
import About from "./landing/About";
import Contact from "./landing/Contact";

// 🔹 Auth
import Login from "./Login-signup/Login";
import Signup from "./Login-signup/Signup";

// 🔹 Alumni Components
import Dashboard from "./Alumni/Dashboard";
import Profile from "./Alumni/Profile";
import CareerTimeline from "./Alumni/CareerTimeline";
import Mentorship from "./Alumni/Mentorship";
import Badges from "./Alumni/Badges";
import Post from "./Alumni/Post";
import MentoringSession from "./Alumni/MentoringSession";
import AlumniDirectory from "./Alumni/AlumniDirectory";
import ActiveAlumni from "./Alumni/ActiveAlumni";
import Contributor from "./Alumni/Contributor";
import CareerAchiever from "./Alumni/CareerAchiever";
import Session from "./Alumni/Session";
import MentorshipHistory from "./Alumni/MentorshipHistory";
import PublicAlumniProfile from "./Alumni/PublicAlumniProfile";

// 🔹 Faculty Components
import FacultyDashboard from "./Faculty/FacultyDashboard";
import ManageStudents from "./Faculty/ManageStudents";
import AlumniInteraction from "./Faculty/AlumniInteraction";
import ManageEvents from "./Faculty/ManageEvents";
import MentorshipPanel from "./Faculty/MentorshipPanel";
import FacultyProfile from "./Faculty/FacultyProfile";
import Inbox from "./Faculty/Inbox";
import Notifications from "./Faculty/Notifications";
import StudentView from "./Faculty/StudentView";
import StudentDashboard from "./Student/StudentDashboard";
import StudentProfile from "./Student/StudentProfile";
import AlumniList from "./Student/AlumniList";
import AlumniProfileStudent from "./Student/AlumniProfileStudent"
import StudentMentorship from "./Student/StudentMentorship";
import StudentWorkshops from "./Student/StudentWorkshops";
import StudentInternships from "./Student/StudentInternships";
import MyMentorship from "./Student/MyMentorship";
import StudentNotifications from "./Student/StudentNotifications";
function App() {
  const [posts, setPosts] = useState([]);
  const [mentorSessions, setMentorSessions] = useState(2);

  return (
    <BrowserRouter>
      <Routes>
        {/* 🔹 Default Route → Landing Page */}
        <Route path="/" element={<LandingPage />} />

        {/* 🔹 Landing Routes */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* 🔹 Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Signup />} />

        {/* ================= ALUMNI ROUTES (WITH LAYOUT) ================= */}
        <Route
          path="/alumni-dashboard"
          element={
            <Layout>
              <Dashboard posts={posts} />
            </Layout>
          }
        />

        <Route
          path="/alumni-profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />

        <Route
          path="/alumni-career"
          element={
            <Layout>
              <CareerTimeline />
            </Layout>
          }
        />

        <Route
          path="/alumni-mentorship"
          element={
            <Layout>
              <Mentorship
                mentorSessions={mentorSessions}
                setMentorSessions={setMentorSessions}
              />
            </Layout>
          }
        />

        <Route
          path="/alumni-badges"
          element={
            <Layout>
              <Badges mentorSessions={mentorSessions} />
            </Layout>
          }
        />

        <Route
          path="/alumni-post"
          element={
            <Layout>
              <Post posts={posts} setPosts={setPosts} />
            </Layout>
          }
        />

        <Route
          path="/alumni/mentoring-session"
          element={<MentoringSession />}
        />
        <Route
          path="/alumni/mentorshiphistory"
          element={<MentorshipHistory />}
        />
        <Route path="/alumni/active-alumni" element={<ActiveAlumni />} />
        <Route path="/alumni/contributor" element={<Contributor />} />
        <Route path="/alumni/career-achiever" element={<CareerAchiever />} />
        <Route path="/alumni/session" element={<Session />} />
        <Route path="/directory" element={<AlumniDirectory />} />
        <Route path="/alumni/:id" element={<PublicAlumniProfile />} />

        {/* ================= FACULTY ROUTES ================= */}
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/manage-students" element={<ManageStudents />} />
        <Route path="/student/:id" element={<StudentView />} />
        <Route path="/alumni-interaction" element={<AlumniInteraction />} />
        <Route path="/manage-events" element={<ManageEvents />} />
        <Route path="/mentorship" element={<MentorshipPanel />} />
        <Route path="/faculty-profile" element={<FacultyProfile />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/notifications" element={<Notifications />} />

        {/* 🔹 Optional: Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/student-dashboard" element={<StudentDashboard/>} />
        <Route path="/student-profile" element={<StudentProfile/>} />
<Route path="/alumni-list" element={<AlumniList />} />
<Route path="/request-mentorship" element={<StudentMentorship />} />
<Route path="/student-workshops" element={<StudentWorkshops />} />
<Route path="/student-internships" element={<StudentInternships />} />
<Route path="/my-mentorship" element={<MyMentorship />} />
<Route path="/alumni-profile/:id" element={<AlumniProfileStudent />} />
<Route path="/student-notifications" element={<StudentNotifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;