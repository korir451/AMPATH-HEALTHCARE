const mysql = require('mysql2/promise');

let connection;

const connectDB = async () => {
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'ampath_healthcare',
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0
    });

    console.log('MySQL connected successfully');
  } catch (error) {
    console.log('MySQL connection failed - running without database');
    console.log(`Error: ${error.message}`);
  }
};

const getConnection = () => connection;

module.exports = { connectDB, getConnection };
