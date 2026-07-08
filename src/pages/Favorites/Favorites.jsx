import { useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { FaHeart, FaTrash } from "react-icons/fa";

// Images
import laptop from "../../assets/images/laptop.jpg";
import graphic from "../../assets/images/graphic.jpg";
import camera from "../../assets/images/camera.jpg";

const Favorites = () => {

  const [items, setItems] = useState([
    {
      id: 1,
      title: "MacBook Pro",
      price: "$700",
      category: "Electronics",
      image: laptop,
    },
    {
      id: 2,
      title: "Graphic Design Service",
      price: "$120",
      category: "Service",
      image: graphic,
    },
    {
      id: 3,
      title: "Canon Camera",
      price: "$400",
      category: "Electronics",
      image: camera,
    },
  ]);

  const handleRemove = (id) => {
    const updatedItems = items.filter((item) => item.id !== id);
    setItems(updatedItems);
  };

  return (
    <DashboardLayout>

      <div className="container mt-4">

        <h2 className="mb-4 text-primary">
          <FaHeart className="me-2 text-info" />
          My Favorite Listings
        </h2>

        {items.length === 0 ? (

          <div className="alert alert-info text-center shadow-sm">
            ❤️ No favorite items available.
          </div>

        ) : (

          <div className="row">

            {items.map((item) => (

              <div className="col-md-4 mb-4" key={item.id}>

                <div
                  className="card shadow-lg border-0 h-100"
                  style={{ borderRadius: "15px" }}
                >

                  <img
                    src={item.image}
                    alt={item.title}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                      borderTopLeftRadius: "15px",
                      borderTopRightRadius: "15px",
                    }}
                  />

                  <div className="card-body d-flex flex-column">

                    <h5 className="fw-bold">
                      {item.title}
                    </h5>

                    <p className="text-muted mb-1">
                      Category: {item.category}
                    </p>

                    <h5 className="text-success mb-3">
                      {item.price}
                    </h5>

                    <button
                      className="btn btn-info text-white mt-auto"
                      onClick={() => handleRemove(item.id)}
                    >
                      <FaTrash className="me-2" />
                      Remove from Favorites
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </DashboardLayout>
  );
};

export default Favorites;