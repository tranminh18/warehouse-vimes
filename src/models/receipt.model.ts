export interface Supplier {
  id: number;
  name: string;
  address?: string;
  phone?: string;
}

export interface ReceiptItem {
  id?: number;
  receipt_id?: number;
  item_name: string;
  unit: string;
  quantity: number;
  unit_price: number;
  total_price?: number;
}

export interface WarehouseReceipt {
  id?: number;
  receipt_number: string;
  receipt_date: string;
  supplier_id?: number | null;
  warehouse: string;
  note?: string;
  items: ReceiptItem[];
}