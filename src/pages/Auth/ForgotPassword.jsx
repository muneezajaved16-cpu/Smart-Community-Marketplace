import { useState } from "react";
import MainLayout from "../../layouts/MainLayout";

const ForgotPassword = () => {

  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email);
  };

  return (
    <MainLayout>

      <div className="container mt-5">

        <h2>Forgot Password</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="email"
            placeholder="Enter Email"
            className="form-control mb-3"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className="btn btn-warning w-100">
            Send Reset Link
          </button>

        </form>

      </div>

    </MainLayout>
  );
};

export default ForgotPassword;