const { DataTypes } = require("sequelize");
const { db } = require("../database/db.js");


const Policy = db.define(
  "Policy",
  {
    id: {
      autoIncrement: true,
      allowNull: false,
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    clientId: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    type: {
      allowNull: false,
      type: DataTypes.STRING(50),
    },
    insurer: {
      allowNull: false,
      type: DataTypes.STRING(100),
    },
    expirationDate: {
      allowNull: false,
      type: DataTypes.DATE,
    },
    status: {
      allowNull: false,
      type: DataTypes.STRING(50),
      defaultValue: 'Activo',
    },
  }
);

module.exports = { Policy };
 