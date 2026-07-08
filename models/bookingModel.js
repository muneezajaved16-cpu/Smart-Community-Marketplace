const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = require("./userModel");
const Service = require("./serviceModel");

const Booking = sequelize.define(
  "Booking",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    provider_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    service_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    booking_date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },

    booking_time: {
      type: DataTypes.TIME,
      allowNull: false,
    },

    message: {
      type: DataTypes.TEXT,
    },

    status: {
      type: DataTypes.ENUM(
        "Pending",
        "Accepted",
        "Rejected",
        "Completed",
        "Cancelled"
      ),
      defaultValue: "Pending",
    },
  },
  {
    tableName: "bookings",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

User.hasMany(Booking, {
  foreignKey: "customer_id",
});

Booking.belongsTo(User, {
  foreignKey: "customer_id",
});

Service.hasMany(Booking, {
  foreignKey: "service_id",
});

Booking.belongsTo(Service, {
  foreignKey: "service_id",
});

module.exports = Booking;