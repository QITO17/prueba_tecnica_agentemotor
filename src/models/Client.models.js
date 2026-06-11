const { DataTypes } = require("sequelize");
const { db } = require("../database/db.js");


const Client = db.define(
  "Client",
  {
    id: {
      autoIncrement: true,
      allowNull: false,
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    name: {
      allowNull: false,
      type: DataTypes.STRING(50),
    },
    phone: {
      allowNull: false,
      type: DataTypes.STRING(15),
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    estado: {
      allowNull: false,
      type: DataTypes.STRING(50),
      defaultValue: 'Activo',
    },

  },
);

module.exports = { Client };
 