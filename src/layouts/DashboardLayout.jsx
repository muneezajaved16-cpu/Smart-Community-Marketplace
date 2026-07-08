import Navbar from "../components/Navbar/Navbar";
import Sidebar from "../components/Sidebar/Sidebar";

const DashboardLayout = ({ children }) => {
  return (
    <>
      {/* Navbar */}
      <Navbar />

      <div
        style={{
          display: "flex",
          minHeight: "calc(100vh - 70px)",
          background: "#f5f9ff",
        }}
      >
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div
          style={{
            flex: 1,
            padding: "30px",
            background: "#eef5ff",
          }}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "30px",
              minHeight: "calc(100vh - 130px)",
              boxShadow: "0 8px 25px rgba(13,110,253,0.08)",
              border: "1px solid #dbeafe",
            }}
          >
            {children}
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardLayout;