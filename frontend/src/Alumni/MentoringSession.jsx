import React, { useState } from "react";
import "./MentoringSession.css";

const MentoringSession = () => {
  /* Dummy session data */
  const session = {
    studentName: "Riya Patel",
    topic: "Frontend Career Guidance",
    date: "15 Mar 2026",
  };

  /* Notes state */
  const [notes, setNotes] = useState("");

  /* Chat messages */
  const [messages, setMessages] = useState([
    { sender: "student", text: "Hello sir, thank you for accepting." },
  ]);
  const [newMsg, setNewMsg] = useState("");

  const sendMessage = () => {
    if (!newMsg.trim()) return;

    setMessages([...messages, { sender: "alumni", text: newMsg }]);
    setNewMsg("");
  };

  const completeSession = () => {
    alert("Session marked as completed!");
  };

  return (
    <div className="session-container">
      <h1 className="session-title">Mentoring Session</h1>

      {/* Student Info */}
      <div className="session-card">
        <h2>{session.studentName}</h2>
        <p className="session-topic">{session.topic}</p>
        <p className="session-date">Date: {session.date}</p>
      </div>

      {/* Chat Section */}
      <div className="chat-box">
        <h3>Discussion</h3>

        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`chat-message ${
                msg.sender === "alumni" ? "alumni" : "student"
              }`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="chat-input">
          <input
            type="text"
            placeholder="Type message..."
            value={newMsg}
            onChange={(e) => setNewMsg(e.target.value)}
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>

      {/* Notes Section */}
      <div className="notes-box">
        <h3>Session Notes</h3>
        <textarea
          placeholder="Write important guidance or resources..."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      {/* Complete Button */}
      <button className="complete-btn" onClick={completeSession}>
        Mark Session Complete
      </button>
    </div>
  );
};

export default MentoringSession;
