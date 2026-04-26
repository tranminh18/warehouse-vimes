CREATE TABLE IF NOT EXISTS suppliers (
  id         SERIAL PRIMARY KEY,
  name       VARCHAR(255) NOT NULL,
  address    TEXT,
  phone      VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS warehouse_receipts (
  id             SERIAL PRIMARY KEY,
  receipt_number VARCHAR(50)  NOT NULL UNIQUE,
  receipt_date   DATE         NOT NULL,
  supplier_id    INT REFERENCES suppliers(id) ON DELETE SET NULL,
  warehouse      VARCHAR(100) NOT NULL,
  note           TEXT,
  created_at     TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS receipt_items (
  id          SERIAL PRIMARY KEY,
  receipt_id  INT            NOT NULL REFERENCES warehouse_receipts(id) ON DELETE CASCADE,
  item_name   VARCHAR(255)   NOT NULL,
  unit        VARCHAR(50)    NOT NULL,
  quantity    DECIMAL(10,2)  NOT NULL CHECK (quantity > 0),
  unit_price  DECIMAL(15,2)  NOT NULL CHECK (unit_price >= 0),
  total_price DECIMAL(15,2)  GENERATED ALWAYS AS (quantity * unit_price) STORED
);

INSERT INTO suppliers (name, address, phone) VALUES
  ('Cong ty Duoc Ha Noi', '12 Le Duan, Ha Noi', '0241234567'),
  ('Cong ty Vat tu Y te TW', '45 Giai Phong, Ha Noi', '0249876543')
ON CONFLICT DO NOTHING;
