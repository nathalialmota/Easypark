const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const ParkingSpot = sequelize.define("ParkingSpot", {
  numero: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  status: {
    type: DataTypes.STRING,
    defaultValue: "livre",
  },

  setor: {
    type: DataTypes.STRING,
  },
});

module.exports = ParkingSpot;