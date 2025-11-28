const mysql = require("mysql2");

const db = mysql.createPool({
  host: process.env.MYSQLHOST || "yamanote.proxy.rlwy.net",
  user: process.env.MYSQLUSER || "root",
  password: process.env.MYSQLPASSWORD || "fPKgKBZBvXnyKxlfeHvtzTWWEzLMruAP",
  database: process.env.MYSQLDATABASE || "railway",
  port: process.env.MYSQLPORT || 11854,
  ssl: {
    rejectUnauthorized: false
  }
});

module.exports = db;
