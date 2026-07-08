import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">

      <img
        src={
          product?.image ||
          "https://via.placeholder.com/300x220?text=Product"
        }
        alt={product?.title}
      />

      <div className="product-body">

        <h3>{product?.title}</h3>

        <p>{product?.description}</p>

        <h4>Rs. {product?.price}</h4>

        <button className="view-btn">
          View Details
        </button>

      </div>

    </div>
  );
};

export default ProductCard;