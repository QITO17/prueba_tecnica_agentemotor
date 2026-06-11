const { DataTypes } = require("sequelize");
const { db } = require("../database/db.js");

const ContactAction = db.define(
  "ContactAction",
  {
    id: {
      autoIncrement: true,
      allowNull: false,
      type: DataTypes.INTEGER,
      primaryKey: true,
    },
    policyId: {
      allowNull: false,
      type: DataTypes.INTEGER,
    },
    note: {
      allowNull: false,
      type: DataTypes.STRING(200),
    },
   
  }
);

module.exports = { ContactAction };
 
  