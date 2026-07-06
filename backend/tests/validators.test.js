// tests/validators.test.js
const { validateComputer } = require('../validators');

describe('validateComputer', () => {
  test('คืนค่า valid=false เมื่อไม่ส่งข้อมูลใด ๆ มา', () => {
    const result = validateComputer({});
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  test('คืนค่า valid=false เมื่อ room ห้ามว่าง', () => {
  const result = validateComputer({
    asset_code: 'PC-200',
    brand_model: 'HP EliteDesk',
    cpu: 'Intel Core i7',
    ram_gb: 16,
    room: '',
  });
  expect(result.valid).toBe(false);
});

  test('คืนค่า valid=false เมื่อ status ไม่อยู่ในรายการที่กำหนด', () => {
    const result = validateComputer({
      asset_code: 'PC-101',
      brand_model: 'Acer Veriton',
      cpu: 'Intel Core i3',
      ram_gb: 8,
      room: 'ห้อง 403',
      status: 'ไม่ทราบ',
    });
    expect(result.valid).toBe(false);
    expect(result.errors.some((e) => e.includes('status'))).toBe(true);
  });

  test('คืนค่า valid=false เมื่อ ram_gb ไม่ใช่ตัวเลข', () => {
    const result = validateComputer({
      asset_code: 'PC-102',
      brand_model: 'Dell Vostro',
      cpu: 'Intel Core i5',
      ram_gb: 'แปด',
      room: 'ห้อง 404',
    });
    expect(result.valid).toBe(false);
  });
});
