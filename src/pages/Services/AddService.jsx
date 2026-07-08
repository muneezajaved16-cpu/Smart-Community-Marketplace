import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";

const AddService = () => {
  const [service, setService] = useState({
    title: "",
    category: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setService({
      ...service,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Service Added Successfully");
  };

  return (
    <DashboardLayout>
      <div className="container mt-4">
        <h2>Add Service</h2>

        <form onSubmit={handleSubmit}>
          <input
            className="form-control mb-3"
            placeholder="Title"
            name="title"
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            placeholder="Category"
            name="category"
            onChange={handleChange}
          />

          <input
            className="form-control mb-3"
            placeholder="Price"
            name="price"
            onChange={handleChange}
          />

          <textarea
            className="form-control mb-3"
            placeholder="Description"
            rows="4"
            name="description"
            onChange={handleChange}
          />

          <button className="btn btn-success">
            Add Service
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AddService;