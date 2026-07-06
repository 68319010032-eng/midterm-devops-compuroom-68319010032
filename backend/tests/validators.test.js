// tests/validators.test.js
const { validateComputer } = require('../validators');

describe('validateComputer', () => {
  test('คืนค่า valid=false เมื่อไม่ส่งข้อมูลใด ๆ มา', () => {
    const result = validateComputer({});
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  test('คืนค่า valid=true เมื่อข้อมูลครบถ้วนและถูกต้อง', () => {
    const result = validateComputer({
      asset_code: 'PC-100',
      brand_model: 'Lenovo ThinkCentre M720',
      cpu: 'Intel Core i5-9400',
      ram_gb: 16,
      room: 'ห้อง 402',
      status: 'ใช้งาน',
    });
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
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
