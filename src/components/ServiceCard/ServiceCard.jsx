import { Link } from "react-router-dom";
import "./ServiceCard.css";

const ServiceCard = ({ service }) => {
  return (
    <div className="service-card">

      <img
        src={
          service?.image ||
          "https://via.placeholder.com/350x220?text=Service"
        }
        alt={service?.title}
      />

      <div className="service-content">

        <h3>{service?.title}</h3>

        <p>{service?.description}</p>

        <h4>Rs. {service?.price}</h4>

        {service?.category && (
          <p className="category">
            {service.category}
          </p>
        )}

        <Link
          to={`/services/${service.id}`}
          className="btn btn-primary w-100"
        >
          View Details
        </Link>

      </div>

    </div>
  );
};

export default ServiceCard;