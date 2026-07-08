const Booking = require("../models/bookingModel");
const Service = require("../models/serviceModel");

const {
  successResponse,
  errorResponse,
} = require("../utils/response");

// =========================
// Create Booking
// =========================

exports.createBooking = async (req, res) => {
  try {

    const service = await Service.findByPk(req.body.service_id);

    if (!service) {
      return errorResponse(res, "Service Not Found", 404);
    }

    const booking = await Booking.create({

      customer_id: req.user.id,

      provider_id: service.user_id,

      service_id: req.body.service_id,

      booking_date: req.body.booking_date,

      booking_time: req.body.booking_time,

      message: req.body.message,

    });

    return successResponse(
      res,
      "Booking Created Successfully",
      booking,
      201
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }
};

// =========================
// Get All Bookings
// =========================

exports.getBookings = async (req, res) => {

  try {

    const bookings = await Booking.findAll({
      order: [["created_at", "DESC"]],
    });

    return successResponse(
      res,
      "Bookings Loaded",
      bookings
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }

};

// =========================
// My Bookings
// =========================

exports.myBookings = async (req, res) => {

  try {

    const bookings = await Booking.findAll({

      where: {

        customer_id: req.user.id,

      },

    });

    return successResponse(
      res,
      "My Bookings",
      bookings
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }

};

// =========================
// Update Status
// =========================

exports.updateBookingStatus = async (req, res) => {

  try {

    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {

      return errorResponse(
        res,
        "Booking Not Found",
        404
      );

    }

    booking.status = req.body.status;

    await booking.save();

    return successResponse(
      res,
      "Booking Updated",
      booking
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }

};

// =========================
// Delete Booking
// =========================

exports.deleteBooking = async (req, res) => {

  try {

    const booking = await Booking.findByPk(req.params.id);

    if (!booking) {

      return errorResponse(
        res,
        "Booking Not Found",
        404
      );

    }

    await booking.destroy();

    return successResponse(
      res,
      "Booking Deleted"
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }

};