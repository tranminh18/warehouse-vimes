import pool from '../db';
import { WarehouseReceipt } from '../models/receipt.model';

export const createReceipt = async (data: WarehouseReceipt) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    if (new Date(data.receipt_date) > new Date()) {
      throw new Error('INVALID_DATE');
    }

    const receiptResult = await client.query(
      `INSERT INTO warehouse_receipts
        (receipt_number, receipt_date, supplier_id, warehouse, note)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [data.receipt_number, data.receipt_date, data.supplier_id || null, data.warehouse, data.note || null]
    );

    const receipt = receiptResult.rows[0];

    for (const item of data.items) {
      await client.query(
        `INSERT INTO receipt_items (receipt_id, item_name, unit, quantity, unit_price)
         VALUES ($1, $2, $3, $4, $5)`,
        [receipt.id, item.item_name, item.unit, item.quantity, item.unit_price]
      );
    }

    await client.query('COMMIT');
    return receipt;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

export const getAllReceipts = async () => {
  const result = await pool.query(
    `SELECT wr.*, s.name AS supplier_name
     FROM warehouse_receipts wr
     LEFT JOIN suppliers s ON wr.supplier_id = s.id
     ORDER BY wr.created_at DESC`
  );
  return result.rows;
};

export const getReceiptById = async (id: number) => {
  const receiptResult = await pool.query(
    `SELECT wr.*, s.name AS supplier_name
     FROM warehouse_receipts wr
     LEFT JOIN suppliers s ON wr.supplier_id = s.id
     WHERE wr.id = $1`,
    [id]
  );
  if (receiptResult.rows.length === 0) return null;

  const itemsResult = await pool.query(
    `SELECT * FROM receipt_items WHERE receipt_id = $1 ORDER BY id`,
    [id]
  );
  return { ...receiptResult.rows[0], items: itemsResult.rows };
};

export const getSuppliers = async () => {
  const result = await pool.query(`SELECT * FROM suppliers ORDER BY name`);
  return result.rows;
};