const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = require("./userModel");

const Notification = sequelize.define(
  "Notification",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    user_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    type: {
      type: DataTypes.ENUM(
        "booking",
        "message",
        "review",
        "product",
        "service",
        "system"
      ),
      defaultValue: "system",
    },

    is_read: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  },
  {
    tableName: "notifications",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

User.hasMany(Notification, {
  foreignKey: "user_id",
});

Notification.belongsTo(User, {
  foreignKey: "user_id",
});

module.exports = Notification;