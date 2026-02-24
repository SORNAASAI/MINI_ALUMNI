import React from "react";

const ChatBox = ({
  selectedAlumni,
  requests,
  messages,
  message,
  setMessage,
  handleSendMessage,
  colors,
  styles,
}) => {
  if (!selectedAlumni) return null;

  const isAccepted = requests[selectedAlumni.id] === "ACCEPTED";
  const isPending = requests[selectedAlumni.id] === "PENDING";

  return (
    <div
      style={{
        ...styles.card,
        marginTop: "24px",
        height: "450px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Header */}
      <div
        style={{
          padding: "16px 20px",
          borderBottom: `1px solid ${colors.border}`,
          fontWeight: "600",
          fontSize: "16px",
          color: colors.primary,
        }}
      >
        Chat with {selectedAlumni.name} ({selectedAlumni.company})
      </div>

      {/* Pending / Not Connected State */}
      {!isAccepted ? (
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
            color: colors.textLight,
          }}
        >
          <h3 style={{ marginBottom: "8px" }}>Request Status</h3>
          <p
            style={{
              color: isPending ? colors.warning : colors.secondary,
              fontWeight: "600",
            }}
          >
            {isPending
              ? "⏳ Waiting for Alumni to Accept..."
              : "Click Connect to start chat"}
          </p>
        </div>
      ) : (
        <>
          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "16px",
              overflowY: "auto",
              background: "#F9FAFB",
            }}
          >
            {(messages[selectedAlumni.id] || []).length === 0 && (
              <p style={{ color: colors.textLight }}>
                Start your conversation with {selectedAlumni.name} 👋
              </p>
            )}

            {(messages[selectedAlumni.id] || []).map((msg, index) => (
              <div
                key={index}
                style={{
                  marginBottom: "12px",
                  display: "flex",
                  justifyContent:
                    msg.sender === "faculty" ? "flex-end" : "flex-start",
                }}
              >
                <div
                  style={{
                    padding: "10px 14px",
                    borderRadius: "14px",
                    maxWidth: "60%",
                    background:
                      msg.sender === "faculty"
                        ? colors.secondary
                        : "#E5E7EB",
                    color: msg.sender === "faculty" ? "#fff" : "#000",
                    fontSize: "14px",
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div
            style={{
              borderTop: `1px solid ${colors.border}`,
              padding: "12px",
              display: "flex",
              gap: "10px",
            }}
          >
            <input
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              style={{
                flex: 1,
                padding: "10px 14px",
                borderRadius: "8px",
                border: `1px solid ${colors.border}`,
                outline: "none",
              }}
            />
            <button
              onClick={handleSendMessage}
              style={{
                padding: "10px 18px",
                borderRadius: "8px",
                border: "none",
                background: colors.secondary,
                color: "#fff",
                fontWeight: "600",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default ChatBox;