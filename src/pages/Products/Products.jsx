import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

// Images
import laptop from "../../assets/images/laptop.jpg";
import camera from "../../assets/images/camera.jpg";
import headphones from "../../assets/images/headphones.jpg";

const Products = () => {
  const navigate = useNavigate();

  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "$700",
      image: laptop,
      description: "High Performance Laptop for Office and Study.",
    },
    {
      id: 2,
      name: "Camera",
      price: "$400",
      image: camera,
      description: "Professional DSLR Camera.",
    },
    {
      id: 3,
      name: "Headphones",
      price: "$80",
      image: headphones,
      description: "Wireless Noise Cancelling Headphones.",
    },
  ];

  return (
    <DashboardLayout>
      <div className="container mt-4">

        <h2 className="mb-4 text-center">
          All Products
        </h2>

        <div className="row">

          {products.map((product) => (

            <div className="col-md-4 mb-4" key={product.id}>

              <div className="card shadow h-100">

                <img
                  src={product.image}
                  alt={product.name}
                  className="card-img-top"
                  style={{
                    height: "220px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body d-flex flex-column">

                  <h5>{product.name}</h5>

                  <p>{product.description}</p>

                  <h6 className="text-success fw-bold">
                    {product.price}
                  </h6>

                  <button
                    className="btn btn-primary mt-auto"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    View Details
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>
    </DashboardLayout>
  );
};

export default Products;