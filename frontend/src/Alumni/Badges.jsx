/*import React from "react";
import "./Badges.css";

function Badges() {
  const badges = [
    {
      id: 1,
      title: "Mentor Badge",
      description: "Complete 3 mentorship sessions.",
      completed: 2,
      total: 3,
    },
    {
      id: 2,
      title: "Active Alumni",
      description: "Update profile and career history.",
      completed: 1,
      total: 1,
    },
    {
      id: 3,
      title: "Contributor Badge",
      description: "Participate in 2 alumni events.",
      completed: 1,
      total: 2,
    },
    {
      id: 4,
      title: "Career Guide",
      description: "Share 5 knowledge posts.",
      completed: 3,
      total: 5,
    },
  ];

  return (
    <div className="badges-container">
      <h2>My Badges</h2>

      <div className="badges-grid">
        {badges.map((badge) => {
          const progressPercent = (badge.completed / badge.total) * 100;
          const earned = badge.completed >= badge.total;

          return (
            <div
              key={badge.id}
              className={`badge-card ${earned ? "earned" : ""}`}
            >
              <div className="badge-icon">
                {earned ? "🏅" : "🎯"}
              </div>

              <h3>{badge.title}</h3>
              <p>{badge.description}</p>

              
              <div className="progress-text">
                {badge.completed} / {badge.total} Completed
              </div>

             
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>

              {earned && <span className="badge-earned">Earned</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Badges;*/
/*import React, { useState, useEffect } from "react";
import "./Badges.css";

const Badges = () => {
  
  const [points, setPoints] = useState(40);

  
  const [badges, setBadges] = useState([
    { id: 1, name: "Mentor", icon: "🎓", required: 20, unlocked: false },
    { id: 2, name: "Active Alumni", icon: "🔥", required: 40, unlocked: false },
    { id: 3, name: "Contributor", icon: "🤝", required: 70, unlocked: false },
    { id: 4, name: "Career Achiever", icon: "🏆", required: 100, unlocked: false },
  ]);

  const [popup, setPopup] = useState(null);

 
  useEffect(() => {
    const updatedBadges = badges.map((badge) => {
      if (!badge.unlocked && points >= badge.required) {
        setPopup(badge.name); // show popup
        return { ...badge, unlocked: true };
      }
      return badge;
    });

    setBadges(updatedBadges);
  }, [points]);

 
  const earnPoints = () => {
    setPoints(points + 10);
  };

  return (
    <div className="badges-container">
      <h1 className="badges-title">My Badges</h1>

      
      <div className="progress-section">
        <p><strong>Total Points:</strong> {points}</p>
        <button className="earn-btn" onClick={earnPoints}>
          Earn 10 Points
        </button>
      </div>

    
      <div className="badges-grid">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`badge-card ${
              badge.unlocked ? "badge-unlocked" : "badge-locked"
            }`}
          >
            <div className="badge-icon">{badge.icon}</div>
            <div className="badge-name">{badge.name}</div>
            <p>{badge.required} pts required</p>
          </div>
        ))}
      </div>


      {popup && (
        <div className="badge-popup">
          <div className="popup-title">🎉 Badge Unlocked!</div>
          <div className="popup-sub">{popup}</div>
        </div>
      )}
    </div>
  );
};

export default Badges;*/
/* 77 import React, { useState, useEffect } from "react";
import "./Badges.css";

const Badges = () => {
 
  const [points, setPoints] = useState(40);

 
  const [badges, setBadges] = useState([
    { id: 1, name: "Mentor", icon: "🎓", required: 20, unlocked: false },
    { id: 2, name: "Active Alumni", icon: "🔥", required: 40, unlocked: false },
    { id: 3, name: "Contributor", icon: "🤝", required: 70, unlocked: false },
    { id: 4, name: "Career Achiever", icon: "🏆", required: 100, unlocked: false },
  ]);

  const [popup, setPopup] = useState(null);

  
  const [showMentorHistory, setShowMentorHistory] = useState(false);

  const mentorshipSessions = [
    { id: 1, student: "Rahul", topic: "React Basics", date: "12 Feb 2026" },
    { id: 2, student: "Ananya", topic: "Career Guidance", date: "05 Jan 2026" },
    { id: 3, student: "Vikram", topic: "Interview Preparation", date: "20 Dec 2025" },
  ];

  
  useEffect(() => {
    const updated = badges.map((badge) => {
      if (!badge.unlocked && points >= badge.required) {
        setPopup(badge.name);
        return { ...badge, unlocked: true };
      }
      return badge;
    });

    setBadges(updated);
  }, [points]);

  
  const earnPoints = () => setPoints(points + 10);


  const handleBadgeClick = (badge) => {
    if (badge.name === "Mentor" && badge.unlocked) {
      setShowMentorHistory(true);
    }
  };

  return (
    <div className="badges-container">
      <h1 className="badges-title">My Badges</h1>

      
      <div className="progress-section">
        <p><strong>Total Points:</strong> {points}</p>
        <button className="earn-btn" onClick={earnPoints}>
          Earn 10 Points
        </button>
      </div>

      
      <div className="badges-grid">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`badge-card ${
              badge.unlocked ? "badge-unlocked" : "badge-locked"
            }`}
            onClick={() => handleBadgeClick(badge)}
          >
            <div className="badge-icon">{badge.icon}</div>
            <div className="badge-name">{badge.name}</div>
            <p>{badge.required} pts required</p>
          </div>
        ))}
      </div>

      
      {showMentorHistory && (
        <div className="mentor-history">
          <h2>Mentorship Sessions Conducted</h2>

          {mentorshipSessions.map((session) => (
            <div key={session.id} className="mentor-card">
              <p><strong>Student:</strong> {session.student}</p>
              <p><strong>Topic:</strong> {session.topic}</p>
              <p><strong>Date:</strong> {session.date}</p>
            </div>
          ))}

          <button
            className="close-btn"
            onClick={() => setShowMentorHistory(false)}
          >
            Close
          </button>
        </div>
      )}

      
      {popup && (
        <div className="badge-popup">
          <div className="popup-title">🎉 Badge Unlocked!</div>
          <div className="popup-sub">{popup}</div>
        </div>
      )}
    </div>
  );
};

export default Badges;*/
/* crt import React from "react";
import { useNavigate } from "react-router-dom";
import "./Badges.css";

const Badges = () => {
  const navigate = useNavigate();

  const badges = [
    { id: 1, name: "Mentor", icon: "🎓", unlocked: true },
    { id: 2, name: "Active Alumni", icon: "🔥", unlocked: true },
    { id: 3, name: "Contributor", icon: "🤝", unlocked: false },
    { id: 4, name: "Career Achiever", icon: "🏆", unlocked: false },
  ];

  const handleClick = (badge) => {
    if (badge.name === "Mentor" && badge.unlocked) {
      navigate("/alumni/mentorship-session");
    }
  };

  return (
    <div className="badges-container">
      <h1>My Badges</h1>

      <div className="badges-grid">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`badge-card ${
              badge.unlocked ? "badge-unlocked" : "badge-locked"
            }`}
            onClick={() => handleClick(badge)}
          >
            <div className="badge-icon">{badge.icon}</div>
            <div className="badge-name">{badge.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Badges;
*/
/* crt import React from "react";
import { useNavigate } from "react-router-dom";
import "./Badges.css";

const Badges = () => {
  const navigate = useNavigate();

  const badges = [
    { name: "Mentor", icon: "🎓", unlocked: true, path: "/alumni/mentorship-session" },
    { name: "Active Alumni", icon: "🔥", unlocked: true, path: "/alumni/active-alumni" },
    { name: "Contributor", icon: "🤝", unlocked: true, path: "/alumni/contributor" },
    { name: "Career Achiever", icon: "🏆", unlocked: true, path: "/alumni/career-achiever" },
  ];

  return (
    <div className="badges-container">
      <h1>My Badges</h1>

      <div className="badges-grid">
        {badges.map((badge, i) => (
          <div
            key={i}
            className={`badge-card ${
              badge.unlocked ? "badge-unlocked" : "badge-locked"
            }`}
            onClick={() => badge.unlocked && navigate(badge.path)}
          >
            <div className="badge-icon">{badge.icon}</div>
            <div className="badge-name">{badge.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Badges;
*/
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Badges.css";

const Badges = () => {
  const navigate = useNavigate();

  const totalPoints = 320;
  const nextBadgePoints = 500;
  const progress = (totalPoints / nextBadgePoints) * 100;

  const badges = [
    {
      name: "Mentor",
      icon: "🎓",
      desc: "Completed 3+ mentorship sessions",
      unlocked: true,
      path: "/alumni/mentorshiphistory",
    },
    {
      name: "Active Alumni",
      icon: "🔥",
      desc: "Regular platform engagement",
      unlocked: true,
      path: "/alumni/active-alumni",
    },
    {
      name: "Contributor",
      icon: "🤝",
      desc: "Shared resources & helped students",
      unlocked: true,
      path: "/alumni/contributor",
    },
    {
      name: "Career Achiever",
      icon: "🏆",
      desc: "Strong professional growth",
      unlocked: true,
      path: "/alumni/career-achiever",
    },
  ];

  return (
    <div className="badges-page">
      {/* Header */}
      <div className="badges-top">
        <h1>Achievements & Recognition</h1>
        <p>Your contribution and career journey in one place.</p>
      </div>

      {/* Progress Card */}
      <div className="progress-card">
        <div>
          <h2>Total Points</h2>
          <span className="points">{totalPoints}</span>
        </div>

        <div className="progress-section">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p>{nextBadgePoints - totalPoints} points to next badge</p>
        </div>
      </div>

      {/* Badge Grid */}
      <div className="badge-grid">
        {badges.map((badge, i) => (
          <div
            key={i}
            className={`badge-box ${badge.unlocked ? "show" : "hide"}`}
            onClick={() => badge.unlocked && navigate(badge.path)}
          >
            <div className="badge-icon">{badge.icon}</div>
            <h3>{badge.name}</h3>
            <p>{badge.desc}</p>
            <span className="badge-status">
              {badge.unlocked ? "Unlocked" : "Locked"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Badges;

