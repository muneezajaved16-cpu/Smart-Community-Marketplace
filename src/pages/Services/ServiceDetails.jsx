import DashboardLayout from "../../layouts/DashboardLayout";

const ServiceDetails = () => {
  return (
    <DashboardLayout>
      <div className="container mt-4">

        <h2>Service Details</h2>

        <div className="card p-4">

          <h3>House Cleaning</h3>

          <p>
            Complete house cleaning service by experienced professionals.
          </p>

          <h5>Category</h5>
          <p>Cleaning</p>

          <h5>Price</h5>
          <p>Rs.1500</p>

          <button className="btn btn-success">
            Book Service
          </button>

        </div>

      </div>
    </DashboardLayout>
  );
};

export default ServiceDetails;