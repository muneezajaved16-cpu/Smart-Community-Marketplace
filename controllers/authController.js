const User = require("../models/userModel");
const { hashPassword, comparePassword } = require("../utils/hashPassword");
const generateToken = require("../utils/jwt");
const { successResponse, errorResponse } = require("../utils/response");

// =========================
// Register
// =========================
exports.register = async (req, res) => {
  try {
    const {
      full_name,
      email,
      password,
      phone,
      location,
      bio,
    } = req.body;

    if (!full_name || !email || !password) {
      return errorResponse(
        res,
        "Full Name, Email and Password are required",
        400
      );
    }

    const existingUser = await User.findOne({
      where: { email },
    });

    if (existingUser) {
      return errorResponse(res, "Email already exists", 400);
    }

    const hashedPassword = await hashPassword(password);

    const user = await User.create({
      full_name,
      email,
      password: hashedPassword,
      phone,
      location,
      bio,
    });

    const token = generateToken(user.id, user.role);

    return successResponse(
      res,
      "User Registered Successfully",
      {
        token,
        user,
      },
      201
    );
  } catch (error) {
    console.log("========== REGISTER ERROR ==========");
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// Login
// =========================
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, "Email and Password are required", 400);
    }

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return errorResponse(res, "Invalid Email", 400);
    }

    const match = await comparePassword(password, user.password);

    if (!match) {
      return errorResponse(res, "Invalid Password", 400);
    }

    const token = generateToken(user.id, user.role);

    return successResponse(res, "Login Successful", {
      token,
      user,
    });
  } catch (error) {
    console.log("========== LOGIN ERROR ==========");
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================
// Get Profile
// =========================
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: {
        exclude: ["password"],
      },
    });

    if (!user) {
      return errorResponse(res, "User not found", 404);
    }

    return successResponse(res, "Profile Loaded", user);
  } catch (error) {
    console.log("========== PROFILE ERROR ==========");
    console.log(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};