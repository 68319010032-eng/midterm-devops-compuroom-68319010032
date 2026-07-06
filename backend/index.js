// index.js
// REST API สำหรับระบบบันทึกข้อมูลเครื่องคอมพิวเตอร์ประจำห้อง (compuroom)
// ผู้จัดทำ: ชื่อ-นามสกุล (แก้ไขให้เป็นชื่อจริง) | รหัสนักศึกษา: 68319010032

const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./db');
const { validateComputer } = require('./validators');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ---------- Health check ----------
app.get('/health', (req, res) => {
  res.json({ status: 'ok', version: '1.0.0' });
});

// ---------- GET /api/computers : ดึงรายการทั้งหมด ----------
app.get('/api/computers', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM computers ORDER BY id ASC'
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูล' });
  }
});

// ---------- GET /api/computers/:id : ดึงข้อมูลรายตัว ----------
app.get('/api/computers/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'SELECT * FROM computers WHERE id = $1',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'ไม่พบเครื่องคอมพิวเตอร์ที่ระบุ' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'เกิดข้อผิดพลาดในการดึงข้อมูล' });
  }
});

// ---------- POST /api/computers : เพิ่มข้อมูลใหม่ ----------
app.post('/api/computers', async (req, res) => {
  const { valid, errors } = validateComputer(req.body);
  if (!valid) {
    return res.status(400).json({ error: 'ข้อมูลไม่ถูกต้อง', details: errors });
  }
  const { asset_code, brand_model, cpu, ram_gb, room, status } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO computers (asset_code, brand_model, cpu, ram_gb, room, status)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [asset_code, brand_model, cpu, ram_gb, room, status || 'ใช้งาน']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล' });
  }
});

// ---------- PUT /api/computers/:id : แก้ไขข้อมูล ----------
app.put('/api/computers/:id', async (req, res) => {
  const { id } = req.params;
  const { valid, errors } = validateComputer(req.body);
  if (!valid) {
    return res.status(400).json({ error: 'ข้อมูลไม่ถูกต้อง', details: errors });
  }
  const { asset_code, brand_model, cpu, ram_gb, room, status } = req.body;
  try {
    const result = await pool.query(
      `UPDATE computers
       SET asset_code = $1, brand_model = $2, cpu = $3, ram_gb = $4, room = $5, status = $6
       WHERE id = $7 RETURNING *`,
      [asset_code, brand_model, cpu, ram_gb, room, status, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'ไม่พบเครื่องคอมพิวเตอร์ที่ระบุ' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'เกิดข้อผิดพลาดในการแก้ไขข้อมูล' });
  }
});

// ---------- DELETE /api/computers/:id : ลบข้อมูล ----------
app.delete('/api/computers/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      'DELETE FROM computers WHERE id = $1 RETURNING *',
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'ไม่พบเครื่องคอมพิวเตอร์ที่ระบุ' });
    }
    res.json({ message: 'ลบข้อมูลสำเร็จ', deleted: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'เกิดข้อผิดพลาดในการลบข้อมูล' });
  }
});

// เริ่มเซิร์ฟเวอร์เฉพาะตอนรันจริง (ไม่รันตอน import ใน test)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`compuroom-api listening on port ${PORT}`);
  });
}

module.exports = app;
