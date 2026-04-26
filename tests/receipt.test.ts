import request from 'supertest';
import app from '../src/app';

const uniqueNumber = `TEST-${Date.now()}`;

const validPayload = {
  receipt_number: uniqueNumber,
  receipt_date: '2026-04-25',
  supplier_id: null,
  warehouse: 'Kho Duoc',
  items: [
    { item_name: 'Gang tay y te', unit: 'Hop', quantity: 10, unit_price: 50000 },
    { item_name: 'Khau trang N95', unit: 'Cai', quantity: 100, unit_price: 15000 },
  ],
};

describe('POST /api/receipts - Tao phieu nhap kho', () => {
  it('Tao phieu hop le -> 201', async () => {
    const res = await request(app).post('/api/receipts').send(validPayload);
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('data');
    expect(res.body.data.receipt_number).toBe(uniqueNumber);
  });

  it('Thieu so phieu -> 400', async () => {
    const { receipt_number, ...body } = validPayload;
    const res = await request(app).post('/api/receipts').send(body);
    expect(res.status).toBe(400);
  });

  it('Thieu ten kho -> 400', async () => {
    const { warehouse, ...body } = validPayload;
    const res = await request(app).post('/api/receipts').send(body);
    expect(res.status).toBe(400);
  });

  it('Danh sach hang rong -> 400', async () => {
    const res = await request(app)
      .post('/api/receipts')
      .send({ ...validPayload, items: [], receipt_number: `EMPTY-${Date.now()}` });
    expect(res.status).toBe(400);
  });

  it('So luong am -> 400', async () => {
    const res = await request(app)
      .post('/api/receipts')
      .send({
        ...validPayload,
        receipt_number: `NEG-${Date.now()}`,
        items: [{ item_name: 'Test', unit: 'Cai', quantity: -1, unit_price: 1000 }],
      });
    expect(res.status).toBe(400);
  });

  it('Ngay tuong lai -> 400', async () => {
    const res = await request(app)
      .post('/api/receipts')
      .send({ ...validPayload, receipt_number: `FUTURE-${Date.now()}`, receipt_date: '2099-01-01' });
    expect(res.status).toBe(400);
  });

  it('So phieu trung -> 409', async () => {
    const dup = { ...validPayload, receipt_number: `DUP-${Date.now()}` };
    await request(app).post('/api/receipts').send(dup);
    const res = await request(app).post('/api/receipts').send(dup);
    expect(res.status).toBe(409);
  });
});

describe('GET /api/receipts - Danh sach phieu', () => {
  it('Tra ve mang -> 200', async () => {
    const res = await request(app).get('/api/receipts');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });
});

describe('GET /api/receipts/:id - Chi tiet phieu', () => {
  it('ID khong ton tai -> 404', async () => {
    const res = await request(app).get('/api/receipts/999999');
    expect(res.status).toBe(404);
  });

  it('ID khong phai so -> 400', async () => {
    const res = await request(app).get('/api/receipts/abc');
    expect(res.status).toBe(400);
  });
});