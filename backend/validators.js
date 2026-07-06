// validators.js
// ฟังก์ชันตรวจสอบข้อมูล "เครื่องคอมพิวเตอร์" ก่อนบันทึกลงฐานข้อมูล
// แยกออกมาเป็น pure function เพื่อให้ทดสอบด้วย Jest ได้โดยไม่ต้องเชื่อมต่อ PostgreSQL จริง

const ALLOWED_STATUS = ['ใช้งาน', 'ส่งซ่อม', 'จำหน่าย'];

function validateComputer(data) {
  const errors = [];

  if (!data || typeof data !== 'object') {
    return { valid: false, errors: ['ไม่มีข้อมูลที่ส่งมา'] };
  }

  if (!data.asset_code || String(data.asset_code).trim() === '') {
    errors.push('asset_code ห้ามว่าง (กรุณาระบุรหัสครุภัณฑ์)');
  }
  if (!data.brand_model || String(data.brand_model).trim() === '') {
    errors.push('brand_model ห้ามว่าง (กรุณาระบุยี่ห้อและรุ่น)');
  }
  if (!data.cpu || String(data.cpu).trim() === '') {
    errors.push('cpu ห้ามว่าง (กรุณาระบุสเปก CPU)');
  }
  if (data.ram_gb === undefined || data.ram_gb === null || Number.isNaN(Number(data.ram_gb))) {
    errors.push('ram_gb ต้องเป็นตัวเลข (กรุณาระบุ RAM เป็นตัวเลข)');
  }
  if (!data.room || String(data.room).trim() === '') {
    errors.push('room ห้ามว่าง (กรุณาระบุห้องที่ติดตั้ง)');
  }
  if (data.status && !ALLOWED_STATUS.includes(data.status)) {
    errors.push(`status ต้องเป็นหนึ่งใน: ${ALLOWED_STATUS.join(', ')}`);
  }

  return { valid: errors.length === 0, errors };
}

module.exports = { validateComputer, ALLOWED_STATUS };
