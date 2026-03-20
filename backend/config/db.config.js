// Import the mysql2 module Promise Wrapper
const mysql = require("mysql2/promise");
// Prepare connection parameters we use to connect to the database
const dbConfig = {
  connectionLimit: 10,
  socketPath: process.env.DB_SOCKET_PATH,
  password: process.env.DB_PASS,
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
};
// Create the connection pool
const pool = mysql.createPool(dbConfig);
// Check if the connection pool is created successfully
if (!pool) {
  console.log("error in connection pool");
} else {
  console.log("connection pool created");
}
// Prepare a function that will execute the SQL queries asynchronously
async function query(sql, params) {
  const [rows, fields] = await pool.execute(sql, params);
  return rows;
}
// NEW: start a transaction
async function getTransactionConnection() {
  const conn1 = await pool.getConnection();
  await conn1.beginTransaction();
  return conn1;
}

// Export the query function for use in the application
module.exports = { query, getTransactionConnection };
