import DashboardLayout from "../../layouts/DashboardLayout";
import { FaCalendarAlt } from "react-icons/fa";

const BookingHistory = () => {

  const bookings = [
    {
      id: 1,
      service: "Graphic Design",
      date: "10 July 2026",
      status: "Completed",
    },
    {
      id: 2,
      service: "Photography",
      date: "15 July 2026",
      status: "Pending",
    },
    {
      id: 3,
      service: "Cleaning Service",
      date: "18 July 2026",
      status: "Cancelled",
    },
    {
      id: 4,
      service: "Electrician",
      date: "22 July 2026",
      status: "Completed",
    },
  ];

  return (
    <DashboardLayout>

      <div className="container mt-4">

        <div className="card shadow">

          <div className="card-header bg-primary text-white">

            <h3 className="mb-0">
              <FaCalendarAlt className="me-2" />
              Booking History
            </h3>

          </div>

          <div className="card-body">

            <div className="table-responsive">

              <table className="table table-hover align-middle">

                <thead className="table-dark">

                  <tr>
                    <th>#</th>
                    <th>Service</th>
                    <th>Booking Date</th>
                    <th>Status</th>
                  </tr>

                </thead>

                <tbody>

                  {bookings.map((item) => (

                    <tr key={item.id}>

                      <td>{item.id}</td>

                      <td>{item.service}</td>

                      <td>{item.date}</td>

                      <td>

                        <span
                          className={`badge ${
                            item.status === "Completed"
                              ? "bg-success"
                              : item.status === "Pending"
                              ? "bg-warning text-dark"
                              : "bg-danger"
                          }`}
                        >
                          {item.status}
                        </span>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>
  );
};

export default BookingHistory;