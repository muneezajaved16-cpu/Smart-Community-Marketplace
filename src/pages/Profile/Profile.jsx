import DashboardLayout from "../../layouts/DashboardLayout";
import profile from "../../assets/images/profile.jpg";

const Profile = () => {
  return (
    <DashboardLayout>
      <div className="container mt-4">

        <div className="card shadow p-4 text-center">

          <img
            src={profile}
            alt="Profile"
            style={{
              width: "160px",
              height: "160px",
              borderRadius: "50%",
              objectFit: "cover",
              margin: "0 auto 20px",
              border: "4px solid #0d6efd",
            }}
          />

          <h3>Muneeza Javed</h3>

          <p>
            <strong>Email:</strong> muneeza@gmail.com
          </p>

          <p>
            <strong>Location:</strong> Pakistan
          </p>

          <p>
            <strong>Role:</strong> Seller
          </p>

          <button className="btn btn-primary mt-3">
            Edit Profile
          </button>

        </div>

      </div>
    </DashboardLayout>
  );
};

export default Profile;