const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'mydb',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || 'root',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    dialectOptions: {
      // Fixes "Public Key Retrieval is not allowed"
      allowPublicKeyRetrieval: true,
      ssl: false,
    },
    logging: false, // optional
  }
);

module.exports = sequelize;
