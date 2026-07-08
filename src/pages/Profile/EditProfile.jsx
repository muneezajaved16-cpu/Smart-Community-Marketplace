import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

const EditProfile = () => {

  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    full_name: user.full_name || "",
    email: user.email || "",
    phone: user.phone || "",
    location: user.location || "",
    bio: user.bio || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(formData));

    alert("Profile Updated Successfully!");

    navigate("/profile");
  };

  return (
    <DashboardLayout>

      <div className="container mt-4">

        <div className="card shadow p-4">

          <h2 className="text-center mb-4">
            Edit Profile
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="full_name"
              className="form-control mb-3"
              placeholder="Full Name"
              value={formData.full_name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              className="form-control mb-3"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              className="form-control mb-3"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
            />

            <input
              type="text"
              name="location"
              className="form-control mb-3"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
            />

            <textarea
              name="bio"
              rows="4"
              className="form-control mb-3"
              placeholder="Bio"
              value={formData.bio}
              onChange={handleChange}
            ></textarea>

            <button
              type="submit"
              className="btn btn-success w-100"
            >
              Save Changes
            </button>

          </form>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default EditProfile;