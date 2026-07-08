import { Link } from "react-router-dom";
import MainLayout from "../../layouts/MainLayout";
import "./Home.css";

const Home = () => {
  return (
    <MainLayout>
      <div className="container text-center mt-5">

        <h1>Welcome to Smart Community Marketplace</h1>

        <p className="mb-4">
          Buy Products, Offer Services and Connect with Local Community.
        </p>

        <Link to="/login" className="btn btn-primary me-3">
          Login
        </Link>

        <Link to="/register" className="btn btn-success">
          Register
        </Link>

      </div>
    </MainLayout>
  );
};

export default Home;