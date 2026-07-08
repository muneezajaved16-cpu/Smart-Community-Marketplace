import DashboardLayout from "../../layouts/DashboardLayout";

const AddProduct = () => {

  return (

    <DashboardLayout>

      <h2>Add Product</h2>

      <form className="card p-4 shadow">

        <input
          className="form-control mb-3"
          placeholder="Product Name"
        />

        <input
          className="form-control mb-3"
          placeholder="Price"
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          placeholder="Description"
        />

        <button className="btn btn-primary">

          Add Product

        </button>

      </form>

    </DashboardLayout>

  );

};

export default AddProduct;