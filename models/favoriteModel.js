const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const User = require("./userModel");
const Product = require("./productModel");

const Favorite = sequelize.define(
  "Favorite",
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

    product_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: "favorites",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  }
);

User.hasMany(Favorite, {
  foreignKey: "user_id",
});

Favorite.belongsTo(User, {
  foreignKey: "user_id",
});

Product.hasMany(Favorite, {
  foreignKey: "product_id",
});

Favorite.belongsTo(Product, {
  foreignKey: "product_id",
});

module.exports = Favorite;