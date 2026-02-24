import React, { useState } from "react";
import "./ConnectionButton.css";

const ConnectionButton = () => {
  // Change initial state to test different UI states
  const [status, setStatus] = useState("not_connected");

  const handleSendRequest = () => {
    setStatus("pending_sent");
  };

  const handleAccept = () => {
    setStatus("connected");
  };

  const handleIgnore = () => {
    setStatus("not_connected");
  };

  const handleCancel = () => {
    setStatus("not_connected");
  };

  return (
    <div className="connection-wrapper">
      {status === "not_connected" && (
        <button className="connect-btn" onClick={handleSendRequest}>
          Connect
        </button>
      )}

      {status === "pending_sent" && (
        <button className="pending-btn" onClick={handleCancel}>
          Pending ✓ (Cancel)
        </button>
      )}

      {status === "pending_received" && (
        <div className="request-actions">
          <button className="accept-btn" onClick={handleAccept}>
            Accept
          </button>
          <button className="ignore-btn" onClick={handleIgnore}>
            Ignore
          </button>
        </div>
      )}

      {status === "connected" && (
        <button className="connected-btn">
          Connected ✓
        </button>
      )}
    </div>
  );
};

export default ConnectionButton;
