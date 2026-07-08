import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

const Chat = () => {

  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  const sendMessage = () => {

    if (message.trim() === "") return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

    setMessages([
      ...messages,
      {
        text: message,
        sender: "me",
        time: currentTime,
      },
    ]);

    setMessage("");
  };

  return (
    <DashboardLayout>

      <div className="container mt-3">

        <div
          className="card shadow border-0"
          style={{ borderRadius: "15px" }}
        >

          {/* Header */}
          <div
            className="card-header text-white"
            style={{
              background: "#6C63FF",
              borderTopLeftRadius: "15px",
              borderTopRightRadius: "15px",
            }}
          >
            <h4 className="mb-0">💬 Messages</h4>
          </div>

          {/* Chat Area */}
          <div
            className="card-body"
            style={{
              height: "450px",
              overflowY: "auto",
              background: "#f8f9ff",
            }}
          >

            {messages.length === 0 ? (

              <div className="text-center text-muted mt-5">
                <h5>No messages yet</h5>
                <p>Start your conversation...</p>
              </div>

            ) : (

              messages.map((msg, index) => (

                <div
                  key={index}
                  className="d-flex justify-content-end mb-3"
                >

                  <div>

                    <div
                      style={{
                        background: "#dbeafe",
                        padding: "10px 15px",
                        borderRadius: "18px",
                        maxWidth: "320px",
                      }}
                    >
                      {msg.text}
                    </div>

                    <small
                      style={{
                        color: "gray",
                        float: "right",
                        marginTop: "3px",
                        fontSize: "12px",
                      }}
                    >
                      {msg.time}
                    </small>

                  </div>

                </div>

              ))

            )}

          </div>

          {/* Input */}
          <div className="card-footer bg-white">

            <div className="d-flex">

              <input
                type="text"
                className="form-control"
                placeholder="Type your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    sendMessage();
                  }
                }}
              />

              <button
                className="btn ms-2"
                onClick={sendMessage}
                style={{
                  background: "#6C63FF",
                  color: "#fff",
                }}
              >
                Send
              </button>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default Chat;