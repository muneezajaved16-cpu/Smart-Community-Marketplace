const User = require("../models/userModel");
const Product = require("../models/productModel");
const Service = require("../models/serviceModel");
const Booking = require("../models/bookingModel");

const {
  successResponse,
  errorResponse,
} = require("../utils/response");

// =====================================
// Dashboard Statistics
// =====================================

exports.dashboard = async (req, res) => {

  try {

    const totalUsers = await User.count();

    const totalProducts = await Product.count();

    const totalServices = await Service.count();

    const totalBookings = await Booking.count();

    return successResponse(res, "Dashboard Data", {

      totalUsers,

      totalProducts,

      totalServices,

      totalBookings,

    });

  } catch (error) {

    return errorResponse(res, error.message);

  }

};

// =====================================
// All Users
// =====================================

exports.getUsers = async (req, res) => {

  try {

    const users = await User.findAll({

      attributes: {

        exclude: ["password"],

      },

    });

    return successResponse(res, "Users Loaded", users);

  } catch (error) {

    return errorResponse(res, error.message);

  }

};

// =====================================
// Suspend User
// =====================================

exports.suspendUser = async (req, res) => {

  try {

    const user = await User.findByPk(req.params.id);

    if (!user) {

      return errorResponse(res, "User Not Found", 404);

    }

    user.status = "suspended";

    await user.save();

    return successResponse(
      res,
      "User Suspended Successfully",
      user
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }

};

// =====================================
// Delete Product
// =====================================

exports.deleteProduct = async (req, res) => {

  try {

    const product = await Product.findByPk(req.params.id);

    if (!product) {

      return errorResponse(
        res,
        "Product Not Found",
        404
      );

    }

    await product.destroy();

    return successResponse(
      res,
      "Product Deleted Successfully"
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }

};

// =====================================
// Delete Service
// =====================================

exports.deleteService = async (req, res) => {

  try {

    const service = await Service.findByPk(req.params.id);

    if (!service) {

      return errorResponse(
        res,
        "Service Not Found",
        404
      );

    }

    await service.destroy();

    return successResponse(
      res,
      "Service Deleted Successfully"
    );

  } catch (error) {

    return errorResponse(res, error.message);

  }

};