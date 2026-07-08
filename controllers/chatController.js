const Message = require("../models/messageModel");
const { successResponse, errorResponse } = require("../utils/response");

// ===========================
// Send Message
// ===========================

exports.sendMessage = async (req, res) => {
  try {
    const message = await Message.create({
      sender_id: req.user.id,
      receiver_id: req.body.receiver_id,
      message: req.body.message,
      image: req.file ? req.file.filename : null,
    });

    return successResponse(
      res,
      "Message Sent Successfully",
      message,
      201
    );
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

// ===========================
// Get Conversation
// ===========================

exports.getConversation = async (req, res) => {
  try {
    const receiverId = req.params.id;

    const messages = await Message.findAll({
      where: {
        receiver_id: receiverId,
      },
      order: [["created_at", "ASC"]],
    });

    return successResponse(
      res,
      "Conversation Loaded",
      messages
    );
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

// ===========================
// Mark Read
// ===========================

exports.markAsRead = async (req, res) => {
  try {
    const message = await Message.findByPk(req.params.id);

    if (!message) {
      return errorResponse(res, "Message Not Found", 404);
    }

    message.is_read = true;

    await message.save();

    return successResponse(
      res,
      "Message Marked Read",
      message
    );
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

// ===========================
// Delete Message
// ===========================

exports.deleteMessage = async (req, res) => {
  try {
    const message = await Message.findByPk(req.params.id);

    if (!message) {
      return errorResponse(res, "Message Not Found", 404);
    }

    await message.destroy();

    return successResponse(
      res,
      "Message Deleted Successfully"
    );
  } catch (error) {
    return errorResponse(res, error.message);
  }
};