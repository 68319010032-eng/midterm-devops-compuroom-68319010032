-- init.sql
-- สร้างตาราง computers อัตโนมัติเมื่อ container postgres เริ่มทำงานครั้งแรก
-- (mount เข้า /docker-entrypoint-initdb.d/ ใน docker-compose.yml)

CREATE TABLE IF NOT EXISTS computers (
    id SERIAL PRIMARY KEY,
    asset_code VARCHAR(50) NOT NULL UNIQUE,
    brand_model VARCHAR(100) NOT NULL,
    cpu VARCHAR(100) NOT NULL,
    ram_gb INTEGER NOT NULL,
    room VARCHAR(50) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'ใช้งาน'
        CHECK (status IN ('ใช้งาน', 'ส่งซ่อม', 'จำหน่าย')),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

-- ข้อมูลตัวอย่าง (seed) เพื่อให้เห็นผลลัพธ์ทันทีตอน demo
INSERT INTO computers (asset_code, brand_model, cpu, ram_gb, room, status)
VALUES
    ('PC-001', 'Dell OptiPlex 3080', 'Intel Core i5-10500', 8, 'ห้อง 401', 'ใช้งาน'),
    ('PC-002', 'HP ProDesk 400 G6', 'Intel Core i3-9100', 4, 'ห้อง 401', 'ส่งซ่อม')
ON CONFLICT (asset_code) DO NOTHING;

-- ????? index ????????????????????????????
CREATE INDEX IF NOT EXISTS idx_computers_room ON computers(room);
