
const mysql = require('mysql2')

const db = mysql.createConnection({
  DB_HOST :'localhost',
  user: 'mantra',
  password: 'sql123',
  database: 'approval_system'
});

db.connect((err) => {
  if (err) {
    console.error(' Database connection failed:', err.message);
  } else {
    console.log(' Database connected successfully!');
  }
});

module.exports = db;