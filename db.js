const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'ternakharimau',
  database: 'db_api'
});

db.connect((err) => {
  if (err) throw err;
  console.log('Database terhubung');
});

module.exports = db;