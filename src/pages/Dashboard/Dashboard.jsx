import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const cardStyle = {
    background: "#f4f4f4",
    padding: "30px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 0 10px rgba(0,0,0,.1)",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>

      <h3>Welcome to Smart Community Marketplace 🚀</h3>

      <hr />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div style={cardStyle} onClick={() => navigate("/products")}>
          <h2>Products</h2>
        </div>

        <div style={cardStyle} onClick={() => navigate("/services")}>
          <h2>Services</h2>
        </div>

        <div style={cardStyle} onClick={() => navigate("/bookings")}>
          <h2>Bookings</h2>
        </div>

        <div style={cardStyle} onClick={() => navigate("/messages")}>
          <h2>Messages</h2>
        </div>

        <div style={cardStyle} onClick={() => navigate("/favorites")}>
          <h2>Favorites</h2>
        </div>

        <div style={cardStyle} onClick={() => navigate("/notifications")}>
          <h2>Notifications</h2>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;