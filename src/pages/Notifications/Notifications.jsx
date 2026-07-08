import DashboardLayout from "../../layouts/DashboardLayout";
import { FaCheckCircle, FaEnvelope, FaBoxOpen, FaStar } from "react-icons/fa";

const Notification = () => {

  const notifications = [
    {
      id: 1,
      icon: <FaCheckCircle className="text-success fs-4" />,
      title: "Booking Confirmed",
      message: "Your booking has been confirmed successfully.",
      time: "5 min ago",
      bg: "success",
    },
    {
      id: 2,
      icon: <FaEnvelope className="text-primary fs-4" />,
      title: "New Message",
      message: "You have received a new message from a customer.",
      time: "15 min ago",
      bg: "primary",
    },
    {
      id: 3,
      icon: <FaBoxOpen className="text-warning fs-4" />,
      title: "Product Approved",
      message: "Your product listing has been approved by Admin.",
      time: "1 hour ago",
      bg: "warning",
    },
    {
      id: 4,
      icon: <FaStar className="text-danger fs-4" />,
      title: "New Review",
      message: "Someone rated your service 5 Stars.",
      time: "Today",
      bg: "danger",
    },
  ];

  return (
    <DashboardLayout>

      <div className="container mt-4">

        <h2 className="mb-4 text-center">
          🔔 Notifications
        </h2>

        {notifications.map((item) => (

          <div
            key={item.id}
            className={`card shadow-sm border-start border-5 border-${item.bg} mb-3`}
          >

            <div className="card-body d-flex justify-content-between align-items-center">

              <div className="d-flex align-items-center">

                <div className="me-3">
                  {item.icon}
                </div>

                <div>
                  <h5 className="mb-1">{item.title}</h5>

                  <p className="mb-0 text-muted">
                    {item.message}
                  </p>
                </div>

              </div>

              <small className="text-secondary">
                {item.time}
              </small>

            </div>

          </div>

        ))}

      </div>

    </DashboardLayout>
  );
};

export default Notification;