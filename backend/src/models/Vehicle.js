const { DataTypes } =
  require("sequelize");

const sequelize =
  require("../config/database");

const Vehicle =
  sequelize.define(
    "Vehicle",
    {
      userId: {
        type:
          DataTypes.INTEGER,
        allowNull: false,
      },

      placa: {
        type:
          DataTypes.STRING,
        allowNull: false,
      },

      marca: {
        type:
          DataTypes.STRING,
        allowNull: false,
      },

      modelo: {
        type:
          DataTypes.STRING,
        allowNull: false,
      },

      cor: {
        type:
          DataTypes.STRING,
        allowNull: false,
      },
    }
  );

module.exports = Vehicle;