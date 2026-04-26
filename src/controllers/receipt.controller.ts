import { Request, Response } from 'express';
import * as receiptService from '../services/receipt.service';

export const createReceipt = async (req: Request, res: Response) => {
  try {
    const data = req.body;

    if (!data.receipt_number?.trim())
      return res.status(400).json({ error: 'Số phiếu nhập kho là bắt buộc' });
    if (!data.receipt_date)
      return res.status(400).json({ error: 'Ngày nhập là bắt buộc' });
    if (!data.warehouse?.trim())
      return res.status(400).json({ error: 'Tên kho là bắt buộc' });
    if (!Array.isArray(data.items) || data.items.length === 0)
      return res.status(400).json({ error: 'Phiếu phải có ít nhất 1 mặt hàng' });

    for (const [i, item] of data.items.entries()) {
      if (!item.item_name?.trim())
        return res.status(400).json({ error: `Dòng ${i + 1}: Tên hàng là bắt buộc` });
      if (!item.quantity || item.quantity <= 0)
        return res.status(400).json({ error: `Dòng ${i + 1}: Số lượng phải lớn hơn 0` });
      if (item.unit_price === undefined || item.unit_price < 0)
        return res.status(400).json({ error: `Dòng ${i + 1}: Đơn giá không hợp lệ` });
    }

    const receipt = await receiptService.createReceipt(data);
    return res.status(201).json({ message: 'Tạo phiếu nhập kho thành công', data: receipt });

  } catch (error: any) {
    if (error.code === '23505')
      return res.status(409).json({ error: 'Số phiếu đã tồn tại trong hệ thống' });
    if (error.message === 'INVALID_DATE')
      return res.status(400).json({ error: 'Ngày nhập không được là ngày trong tương lai' });
    console.error(error);
    return res.status(500).json({ error: 'Lỗi server' });
  }
};

export const getAllReceipts = async (_req: Request, res: Response) => {
  try {
    const receipts = await receiptService.getAllReceipts();
    return res.json({ data: receipts });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Lỗi server' });
  }
};

export const getReceiptById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(String(req.params.id));
    if (isNaN(id))
      return res.status(400).json({ error: 'ID không hợp lệ' });

    const receipt = await receiptService.getReceiptById(id);
    if (!receipt)
      return res.status(404).json({ error: 'Không tìm thấy phiếu nhập kho' });

    return res.json({ data: receipt });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Lỗi server' });
  }
};

export const getSuppliers = async (_req: Request, res: Response) => {
  try {
    const suppliers = await receiptService.getSuppliers();
    return res.json({ data: suppliers });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Lỗi server' });
  }
};