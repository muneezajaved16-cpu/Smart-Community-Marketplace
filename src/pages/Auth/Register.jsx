import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import MainLayout from "../../layouts/MainLayout";

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
    phone: "",
    location: "",
    bio: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        formData
      );

      localStorage.setItem(
        "user",
        JSON.stringify({
          full_name: formData.full_name,
          email: formData.email,
          phone: formData.phone,
          location: formData.location,
          bio: formData.bio,
        })
      );

      alert("Registration Successful!");

      console.log(response.data);

      navigate("/profile");

    } catch (error) {

      console.log("Registration Error:", error);

      if (error.response) {

        console.log("Backend Response:", error.response.data);

        alert(
          error.response.data.message ||
          JSON.stringify(error.response.data)
        );

      } else {

        alert("Server not responding. Please check backend.");

      }

    }
  };

  return (

    <MainLayout>

      <div className="container mt-5" style={{ maxWidth: "600px" }}>

        <div className="card shadow-lg border-0 rounded-4 p-4">

          <h2 className="text-center mb-4 text-primary">
            Create Your Account
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="mb-3">
              <label className="form-label">
                Full Name
              </label>

              <input
                type="text"
                name="full_name"
                className="form-control"
                placeholder="Enter Full Name"
                value={formData.full_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Email
              </label>

              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Password
              </label>

              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Phone
              </label>

              <input
                type="text"
                name="phone"
                className="form-control"
                placeholder="03XXXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Location
              </label>

              <input
                type="text"
                name="location"
                className="form-control"
                placeholder="Enter Location"
                value={formData.location}
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">
                Bio
              </label>

              <textarea
                name="bio"
                rows="4"
                className="form-control"
                placeholder="Write something about yourself..."
                value={formData.bio}
                onChange={handleChange}
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
            >
              Register
            </button>

          </form>

          <p className="text-center mt-4">

            Already have an account?

            <Link to="/login">
              {" "}Login
            </Link>

          </p>

        </div>

      </div>

    </MainLayout>

  );
};

export default Register;