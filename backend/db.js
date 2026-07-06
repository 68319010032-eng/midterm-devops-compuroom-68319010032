// db.js
// เชื่อมต่อ PostgreSQL ด้วย pg.Pool
// ค่าทั้งหมดอ่านจาก Environment Variables เท่านั้น ห้าม hardcode รหัสผ่านในโค้ด
const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle PostgreSQL client', err);
});

module.exports = pool;
