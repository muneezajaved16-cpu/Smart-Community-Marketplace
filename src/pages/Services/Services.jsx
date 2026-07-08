import DashboardLayout from "../../layouts/DashboardLayout";
import ServiceCard from "../../components/ServiceCard/ServiceCard";

// Images
import cleaning from "../../assets/images/cleaning.jpg";
import electrician from "../../assets/images/electrician.jpg";
import plumber from "../../assets/images/plumber.jpg";

const services = [
  {
    id: 1,
    title: "Cleaning",
    price: 1200,
    description: "Professional Cleaning Service",
    image: cleaning,
    category: "Home Service",
  },
  {
    id: 2,
    title: "Electrician",
    price: 900,
    description: "Expert Electrician Available",
    image: electrician,
    category: "Repair Service",
  },
  {
    id: 3,
    title: "Plumber",
    price: 700,
    description: "Quick Plumbing Service",
    image: plumber,
    category: "Home Service",
  },
];

const Services = () => {
  return (
    <DashboardLayout>
      <div className="container mt-4">

        <h2 className="mb-4 text-center">
          Services
        </h2>

        <div className="row">

          {services.map((service) => (
            <div className="col-md-4 mb-4" key={service.id}>
              <ServiceCard service={service} />
            </div>
          ))}

        </div>

      </div>
    </DashboardLayout>
  );
};

export default Services;