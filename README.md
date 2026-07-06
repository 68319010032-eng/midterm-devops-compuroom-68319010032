# 💻 compuroom — ระบบบันทึกข้อมูลเครื่องคอมพิวเตอร์ประจำห้อง

**ชื่อ–นามสกุล:** (นายสุเมธ แสงนา)
**รหัสนักศึกษา:** 68319010032
**กลุ่มเรียน:** (ปวส2/2)

![CI](https://github.com/68319010032-eng/midterm-devops-compuroom-68319010032/actions/workflows/ci.yml/badge.svg)

DevOps Mini Project — สอบกลางภาคปฏิบัติ วิทยาลัยเทคนิคเลย
ระบบ CRUD สำหรับบันทึกข้อมูลเครื่องคอมพิวเตอร์ในห้องปฏิบัติการของแผนก
พัฒนาโดยประยุกต์ความรู้ Week 1–5: Git → Web App → Docker → Docker Hub → CI Pipeline

---

## 📦 เทคโนโลยีที่ใช้

| ส่วนประกอบ | เทคโนโลยี |
|---|---|
| Backend | Node.js + Express |
| Database | PostgreSQL |
| Frontend | HTML + Vanilla JavaScript |
| Container | Docker & Docker Compose |
| Registry | Docker Hub |
| CI/CD | GitHub Actions |

---

## 🗂 โครงสร้างข้อมูล (ตาราง `computers`)

| ฟิลด์ | คำอธิบาย |
|---|---|
| `asset_code` | รหัสครุภัณฑ์/รหัสเครื่อง |
| `brand_model` | ยี่ห้อและรุ่น |
| `cpu` | สเปก CPU |
| `ram_gb` | RAM (GB) |
| `room` | ห้องที่ติดตั้ง |
| `status` | สถานะ: ใช้งาน / ส่งซ่อม / จำหน่าย |

---

## 🔌 API Endpoints

| Method | Path | คำอธิบาย |
|---|---|---|
| GET | `/health` | ตรวจสอบสถานะ API |
| GET | `/api/computers` | ดึงรายการเครื่องคอมพิวเตอร์ทั้งหมด |
| GET | `/api/computers/:id` | ดึงข้อมูลเครื่องคอมพิวเตอร์ตาม id |
| POST | `/api/computers` | เพิ่มข้อมูลเครื่องคอมพิวเตอร์ใหม่ |
| PUT | `/api/computers/:id` | แก้ไขข้อมูลเครื่องคอมพิวเตอร์ |
| DELETE | `/api/computers/:id` | ลบข้อมูลเครื่องคอมพิวเตอร์ |

---

## 🚀 วิธีรันโปรเจกต์

### แบบที่ 1: Dev (build จาก source เอง)

```bash
git clone https://github.com/68319010032-eng/midterm-devops-compuroom-68319010032.git
cd midterm-devops-compuroom-68319010032
cp .env.example .env
docker compose up -d --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:3000/api/computers
- Health check: http://localhost:3000/health

### แบบที่ 2: Prod (pull image จาก Docker Hub)

```bash
cp .env.example .env
docker compose -f docker-compose.prod.yml up -d
```

ไม่ต้อง build เอง ระบบจะ pull image `compuroom-api` และ `compuroom-web` จาก Docker Hub มารันทันที

---

## 🐳 Docker Hub Repository

- Backend: https://hub.docker.com/r/sumetsangna/compuroom-api
- Frontend: https://hub.docker.com/r/sumetsangna/compuroom-web

---

## 🔄 CI Pipeline

Pipeline ทำงานอัตโนมัติเมื่อ push ไป `develop` / `feature/*` หรือเปิด Pull Request เข้า `main` ประกอบด้วย 3 jobs เรียงลำดับ:

1. **lint** — ตรวจสอบโค้ดด้วย ESLint
2. **test** — รัน Unit Test ด้วย Jest + Supertest
3. **build** — build Docker image ทั้ง backend และ frontend

---

## 🧪 การทดสอบในเครื่อง (local)

```bash
cd backend
npm install
npm run lint
npm test
```

---

## 📁 โครงสร้างไฟล์

```
midterm-devops-compuroom-68319010032/
├── README.md
├── .gitignore
├── .env.example
├── docker-compose.yml
├── docker-compose.prod.yml
├── .github/workflows/ci.yml
├── backend/
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   ├── index.js
│   ├── db.js
│   ├── validators.js
│   ├── init.sql
│   ├── eslint.config.js
│   └── tests/
│       ├── validators.test.js
│       └── health.test.js
└── frontend/
    ├── Dockerfile
    ├── .dockerignore
    ├── index.html
    └── app.js
```

## Troubleshooting
?????? docker compose ???? backend ??? database ?????? ????????????? service db ?????????????? (healthcheck ????)
