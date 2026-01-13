// config/db.js
// For this stage, we will use mock data to ensure immediate functionality.
// If a real DB is needed later, we can uncomment the MySQL connection part.

/*
const mysql = require('mysql2');
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'songthaew_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
module.exports = pool.promise();
*/

module.exports = {
    // Mock mode indicator
    isMock: true
};
