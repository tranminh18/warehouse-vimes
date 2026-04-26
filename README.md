# Warehouse Receipt Management - VIMES Test

He thong quan ly phieu nhap kho vat tu y te.

## Cong nghe su dung
- **Backend**: Node.js, Express, TypeScript
- **Database**: PostgreSQL (libpq qua package `pg`)
- **Test**: Jest + Supertest

## Yeu cau he thong
- Node.js >= 18
- PostgreSQL >= 14

## Cai dat va chay

### 1. Clone project
git clone https://github.com/tranminh18/warehouse-vimes.git
cd warehouse-vimes

### 2. Cai dependencies
npm install

### 3. Cau hinh moi truong
cp .env.example .env
# Mo file .env va dien thong tin database

### 4. Tao database
psql -U postgres -c "CREATE DATABASE warehouse_db;"
psql -U postgres -d warehouse_db -f src/db/schema.sql

### 5. Chay server
npm run dev
# Mo http://localhost:3000

### 6. Chay unittest
npm test

## Cau truc database

suppliers (nha cung cap)
warehouse_receipts (phieu nhap kho)
receipt_items (chi tiet hang hoa trong phieu)

## API Endpoints

| Method | Endpoint          | Mo ta                  |
|--------|-------------------|------------------------|
| POST   | /api/receipts     | Tao phieu nhap kho     |
| GET    | /api/receipts     | Lay danh sach phieu    |
| GET    | /api/receipts/:id | Lay chi tiet 1 phieu   |
| GET    | /api/suppliers    | Lay danh sach nha CC   |

## Ket qua unittest
Tests: 10 passed, 10 total