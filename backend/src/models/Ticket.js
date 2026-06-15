const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Ticket = sequelize.define("Ticket", {

  userId: {
    type: DataTypes.INTEGER,
    allowNull: true,
  },

  placa: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  vagaNumero: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  entrada: {
    type: DataTypes.DATE,
    allowNull: false,
  },

  saida: {
    type: DataTypes.DATE,
    allowNull: true,
  },

  valor: {
    type: DataTypes.FLOAT,
    defaultValue: 0,
  },

  statusPagamento: {
    type: DataTypes.STRING,
    defaultValue: "pendente",
  },

  formaPagamento: {
    type: DataTypes.STRING,
    allowNull: true,
  },

  status: {
    type: DataTypes.STRING,
    defaultValue: "ativo",
  },

});

module.exports = Ticket;