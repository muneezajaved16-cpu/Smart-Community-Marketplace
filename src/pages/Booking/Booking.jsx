import { useState } from "react";
import { toast } from "react-hot-toast";
import DashboardLayout from "../../layouts/DashboardLayout";

const Booking = () => {

  const [booking, setBooking] = useState({
    service: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setBooking({
      ...booking,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      booking.service === "" ||
      booking.date === "" ||
      booking.time === ""
    ) {
      toast.error("Please fill all fields");
      return;
    }

    toast.success("Booking Confirmed Successfully!");

    setBooking({
      service: "",
      date: "",
      time: "",
    });
  };

  return (
    <DashboardLayout>

      <div className="container mt-4">

        <h2 className="mb-4">
          Book a Service
        </h2>

        <form
          className="card p-4 shadow"
          onSubmit={handleSubmit}
        >

          <div className="mb-3">
            <label className="form-label">
              Service Name
            </label>

            <input
              type="text"
              name="service"
              className="form-control"
              placeholder="Enter service"
              value={booking.service}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Select Date
            </label>

            <input
              type="date"
              name="date"
              className="form-control"
              value={booking.date}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">
              Select Time
            </label>

            <input
              type="time"
              name="time"
              className="form-control"
              value={booking.time}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
          >
            Confirm Booking
          </button>

        </form>

      </div>

    </DashboardLayout>
  );
};

export default Booking;