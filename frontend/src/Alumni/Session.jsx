import React, { useState, useEffect } from "react";
import "./Session.css";

const Session = () => {
  const [messages, setMessages] = useState([
    { sender: "student", text: "Hello sir, I need help with React." },
  ]);
  const [input, setInput] = useState("");
  const [notes, setNotes] = useState("");
  const [rating, setRating] = useState(0);
  const [completed, setCompleted] = useState(false);

  const [completedCount, setCompletedCount] = useState(
    Number(localStorage.getItem("completedSessions")) || 0
  );

  /* ---------- SEND MESSAGE ---------- */
  const sendMessage = () => {
    if (!input.trim()) return;

    setMessages([...messages, { sender: "mentor", text: input }]);
    setInput("");
  };

  /* ---------- COMPLETE SESSION ---------- */
  const completeSession = () => {
    if (completed) return;

    const newCount = completedCount + 1;
    setCompletedCount(newCount);
    localStorage.setItem("completedSessions", newCount);

    setCompleted(true);
  };

  /* ---------- DOWNLOAD CERTIFICATE ---------- */
  const downloadCertificate = () => {
    const content = `
      Mentoring Session Certificate

      Mentor: Alumni Mentor
      Student: Demo Student
      Rating: ${rating} / 5

      Notes:
      ${notes}

      Status: Completed Successfully
    `;

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "Mentoring_Certificate.txt";
    link.click();
  };

  /* ---------- AUTO BADGE UNLOCK ---------- */
  const mentorBadgeUnlocked = completedCount >= 3;

  return (
    <div className="session-container">
      <h2>Mentoring Session</h2>

      {/* CHAT UI */}
      <div className="chat-box">
        {messages.map((msg, i) => (
          <div key={i} className={`msg ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button onClick={sendMessage}>Send</button>
      </div>

      {/* NOTES */}
      <textarea
        placeholder="Write meeting notes..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      {/* RATING */}
      <div className="rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star} onClick={() => setRating(star)}>
            {star <= rating ? "⭐" : "☆"}
          </span>
        ))}
      </div>

      {/* COMPLETE BUTTON */}
      <button className="complete-btn" onClick={completeSession}>
        Complete Session
      </button>

      {completed && (
        <div className="success-box">
          ✅ Session Completed

          <button onClick={downloadCertificate}>
            Download Certificate
          </button>
        </div>
      )}

      {/* BADGE UNLOCK MESSAGE */}
      {mentorBadgeUnlocked && (
        <div className="badge-unlock">
          🎉 Mentor Badge Unlocked!
        </div>
      )}
    </div>
  );
};

export default Session;

