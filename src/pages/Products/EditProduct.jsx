import DashboardLayout from "../../layouts/DashboardLayout";

const EditProduct = () => {

  return (

    <DashboardLayout>

      <h2>Edit Product</h2>

      <form className="card p-4 shadow">

        <input
          className="form-control mb-3"
          defaultValue="Gaming Laptop"
        />

        <input
          className="form-control mb-3"
          defaultValue="$900"
        />

        <textarea
          className="form-control mb-3"
          rows="4"
          defaultValue="Gaming Laptop Description"
        />

        <button className="btn btn-warning">

          Update Product

        </button>

      </form>

    </DashboardLayout>

  );

};

export default EditProduct;