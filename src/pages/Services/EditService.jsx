import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

const EditService = () => {
  const [service, setService] = useState({
    title: "Plumbing Service",
    category: "Home",
    price: "500",
    description: "Professional Plumbing Service",
  });

  const handleChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Service Updated Successfully");
  };

  return (
    <DashboardLayout>
      <div className="container mt-4">
        <h2>Edit Service</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            value={service.title}
            name="title"
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            value={service.category}
            name="category"
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            value={service.price}
            name="price"
            onChange={handleChange}
          />

          <textarea
            className="form-control mb-3"
            rows="4"
            value={service.description}
            name="description"
            onChange={handleChange}
          />

          <button className="btn btn-primary">
            Update Service
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default EditService;