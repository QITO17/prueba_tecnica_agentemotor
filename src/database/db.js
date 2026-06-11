const { Sequelize, sequelize } = require('sequelize');

const db = new Sequelize({
  dialect: process.env.DIALECT,
  host: process.env.HOST,
  username: process.env.USERN,
  password: process.env.PASSWORD,
  database: process.env.DATABASE,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  logging: false,
  dialectOptions: {
    ssl: {
      require: true, 
      rejectUnauthorized: true 
    }
  }
});

module.exports = { db, sequelize };