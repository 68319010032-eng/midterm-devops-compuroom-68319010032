// app.js// อัปเดตล่าสุด: เพิ่มการจัดการ error message ให้ผู้ใช้เห็นชัดเจนขึ้น
// เรียกใช้ REST API ของ backend (compuroom-api) เพื่อทำ CRUD
// หมายเหตุ: backend รันอยู่คนละ container กับ frontend แต่ browser เข้าถึงผ่าน
// พอร์ตที่ map ไว้บนเครื่อง host (ดู docker-compose.yml -> backend ports "3000:3000")
// ถ้า deploy จริงบน domain อื่น ให้แก้ค่า API_BASE ด้วย
const API_BASE = 'http://localhost:3000/api/computers';

const form = document.getElementById('computer-form');
const idField = document.getElementById('computer-id');
const assetCodeField = document.getElementById('asset_code');
const brandModelField = document.getElementById('brand_model');
const cpuField = document.getElementById('cpu');
const ramField = document.getElementById('ram_gb');
const roomField = document.getElementById('room');
const statusField = document.getElementById('status');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');
const tableBody = document.getElementById('computer-list');
const messageEl = document.getElementById('message');

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = type;
  setTimeout(() => { messageEl.textContent = ''; }, 3000);
}

function statusClass(status) {
  if (status === 'ใช้งาน') return 'status status-active';
  if (status === 'ส่งซ่อม') return 'status status-repair';
  return 'status status-retired';
}

async function fetchComputers() {
  tableBody.innerHTML = '<tr><td colspan="7">กำลังโหลดข้อมูล...</td></tr>';
  try {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('โหลดข้อมูลไม่สำเร็จ');
    const data = await res.json();
    renderTable(data);
  } catch (err) {
    tableBody.innerHTML = `<tr><td colspan="7" class="error">เกิดข้อผิดพลาด: ${err.message}</td></tr>`;
  }
}

function renderTable(items) {
  if (!items || items.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="7">ยังไม่มีข้อมูล</td></tr>';
    return;
  }
  tableBody.innerHTML = items.map((item) => `
    <tr>
      <td>${item.asset_code}</td>
      <td>${item.brand_model}</td>
      <td>${item.cpu}</td>
      <td>${item.ram_gb}</td>
      <td>${item.room}</td>
      <td><span class="${statusClass(item.status)}">${item.status}</span></td>
      <td>
        <button class="btn-edit" data-id="${item.id}">แก้ไข</button>
        <button class="btn-danger" data-id="${item.id}" data-action="delete">ลบ</button>
      </td>
    </tr>
  `).join('');

  tableBody.querySelectorAll('.btn-edit').forEach((btn) => {
    btn.addEventListener('click', () => loadForEdit(btn.dataset.id, items));
  });
  tableBody.querySelectorAll('[data-action="delete"]').forEach((btn) => {
    btn.addEventListener('click', () => deleteComputer(btn.dataset.id));
  });
}

function loadForEdit(id, items) {
  const item = items.find((c) => String(c.id) === String(id));
  if (!item) return;
  idField.value = item.id;
  assetCodeField.value = item.asset_code;
  brandModelField.value = item.brand_model;
  cpuField.value = item.cpu;
  ramField.value = item.ram_gb;
  roomField.value = item.room;
  statusField.value = item.status;
  formTitle.textContent = `แก้ไขข้อมูลเครื่อง: ${item.asset_code}`;
  submitBtn.textContent = '💾 บันทึกการแก้ไข';
  cancelBtn.style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetForm() {
  form.reset();
  idField.value = '';
  formTitle.textContent = 'เพิ่มข้อมูลเครื่องคอมพิวเตอร์';
  submitBtn.textContent = '💾 บันทึก';
  cancelBtn.style.display = 'none';
}

async function deleteComputer(id) {
  if (!confirm('ยืนยันการลบข้อมูลเครื่องนี้หรือไม่?')) return;
  try {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('ลบข้อมูลไม่สำเร็จ');
    showMessage('ลบข้อมูลสำเร็จ', 'success');
    fetchComputers();
  } catch (err) {
    showMessage(err.message, 'error');
  }
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    asset_code: assetCodeField.value.trim(),
    brand_model: brandModelField.value.trim(),
    cpu: cpuField.value.trim(),
    ram_gb: Number(ramField.value),
    room: roomField.value.trim(),
    status: statusField.value,
  };

  const id = idField.value;
  const isEdit = Boolean(id);
  const url = isEdit ? `${API_BASE}/${id}` : API_BASE;
  const method = isEdit ? 'PUT' : 'POST';

  try {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'บันทึกข้อมูลไม่สำเร็จ');
    showMessage(isEdit ? 'แก้ไขข้อมูลสำเร็จ' : 'เพิ่มข้อมูลสำเร็จ', 'success');
    resetForm();
    fetchComputers();
  } catch (err) {
    showMessage(err.message, 'error');
  }
});

cancelBtn.addEventListener('click', resetForm);

fetchComputers();
