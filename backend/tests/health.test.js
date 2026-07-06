// tests/health.test.js
// ทดสอบ endpoint /health ด้วย supertest — endpoint นี้ไม่แตะฐานข้อมูล
// จึงรันผ่านได้ใน CI pipeline โดยไม่ต้องมี PostgreSQL จริง
const request = require('supertest');
const app = require('../index');

describe('GET /health', () => {
  test('ตอบกลับ status 200 พร้อม field status และ version', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('version');
  });
});
