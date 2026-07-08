import { useParams } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";

const products = [
  {
    id: 1,
    name: "Laptop",
    price: "$700",
    image: "https://via.placeholder.com/500x250?text=Laptop",
    description: "High Performance Laptop for Office and Study.",
  },
  {
    id: 2,
    name: "Camera",
    price: "$400",
    image: "https://via.placeholder.com/500x250?text=Camera",
    description: "Professional DSLR Camera.",
  },
  {
    id: 3,
    name: "Headphones",
    price: "$80",
    image: "https://via.placeholder.com/500x250?text=Headphones",
    description: "Wireless Noise Cancelling Headphones.",
  },
];

const ProductDetails = () => {
  const { id } = useParams();

  const product = products.find((item) => item.id === parseInt(id));

  if (!product) {
    return (
      <DashboardLayout>
        <div className="container mt-4">
          <h2>Product Not Found</h2>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="container mt-4">

        <div className="card shadow p-4">

          <img
            src={product.image}
            alt={product.name}
            className="img-fluid mb-3"
          />

          <h2>{product.name}</h2>

          <h4 className="text-success">{product.price}</h4>

          <p>{product.description}</p>

          <button className="btn btn-success">
            Buy Now
          </button>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default ProductDetails;