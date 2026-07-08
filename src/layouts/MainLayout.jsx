import React from "react";

const MainLayout = ({ children }) => {
  return (
    <>
      {/* Header */}
      <header
        style={{
          background: "linear-gradient(90deg, #0d6efd, #4f9cff)",
          color: "#fff",
          padding: "18px 30px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontWeight: "bold",
            }}
          >
            🏘 Smart Community Marketplace
          </h2>

          <span
            style={{
              fontSize: "15px",
              opacity: "0.9",
            }}
          >
            Buy • Sell • Hire Services
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main
        style={{
          minHeight: "82vh",
          background: "#eef3f9",
          padding: "40px 20px",
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            background: "#fff",
            borderRadius: "15px",
            padding: "30px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.08)",
          }}
        >
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer
        style={{
          background: "#0d6efd",
          color: "#fff",
          textAlign: "center",
          padding: "18px",
          marginTop: "20px",
        }}
      >
        <h6 style={{ marginBottom: "8px" }}>
          Smart Community Marketplace
        </h6>

        <p style={{ margin: 0, fontSize: "14px" }}>
          © 2026 All Rights Reserved | Developed by Muneeza Javed
        </p>
      </footer>
    </>
  );
};

export default MainLayout;