// db.js
const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DB_CONNECTION, {
    dialect: 'postgres',
    logging: false,
});

module.exports = sequelize;