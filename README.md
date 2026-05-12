# Classroom Scheduling Management System

ระบบจัดการตารางสอนสำหรับคณะวิทยาการคอมพิวเตอร์

## Tech Stack

- **Frontend** — React 19, TypeScript, Vite, Tailwind CSS, shadcn/ui
- **Backend** — Node.js, Express 5, TypeScript, Prisma 7
- **Database** — PostgreSQL 16

---

## วิธีรัน (Docker)

วิธีนี้ง่ายที่สุด ไม่ต้องติดตั้ง Node หรือ PostgreSQL เอง

**1. ติดตั้ง [Docker Desktop](https://www.docker.com/products/docker-desktop)**

**2. Copy ไฟล์ environment**

```bash
cp .env.example .env
```

แก้ค่าใน `.env` ตามต้องการ:

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=schedule_db

DATABASE_URL=postgresql://postgres:postgres@postgres:5432/schedule_db
PORT=5000

VITE_API_URL=http://localhost:5000/api
```

**3. รันทุก service**

```bash
docker compose up --build
```

| Service  | URL                       |
|----------|---------------------------|
| Frontend | http://localhost:5173     |
| Backend  | http://localhost:5000/api |
| Database | localhost:5432            |

---

## วิธีรัน (Local Development)

### ความต้องการ

- Node.js 20+
- PostgreSQL 16

### 1. ติดตั้ง dependencies

```bash
# Backend
cd backend && npm install

# Frontend
cd frontend && npm install
```

### 2. ตั้งค่า environment

สร้างไฟล์ `backend/.env`:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/schedule_db
PORT=5000
```

### 3. รัน database migration

```bash
cd backend
npx prisma migrate dev
```

### 4. รัน backend และ frontend

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

---

## โครงสร้างโปรเจค

```
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   └── server.ts
│   └── prisma.config.ts
├── frontend/
│   └── src/
│       ├── components/
│       │   └── ui/          # shadcn/ui components
│       ├── pages/
│       ├── api/
│       └── types/
├── docker-compose.yml
└── .env.example
```

## API Endpoints

| Method | Path                    | Description         |
|--------|-------------------------|---------------------|
| GET    | /api/subjects           | ดึงรายวิชาทั้งหมด      |
| POST   | /api/subjects           | เพิ่มรายวิชา           |
| PUT    | /api/subjects/:id       | แก้ไขรายวิชา           |
| DELETE | /api/subjects/:id       | ลบรายวิชา             |
| POST   | /api/subjects/import    | นำเข้าข้อมูลจาก CSV    |
