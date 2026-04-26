import express from 'express';
import dotenv from 'dotenv';
import receiptRoutes from './routes/receipt.routes';
import { getSuppliers } from './controllers/receipt.controller';

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static('public'));

app.use('/api/receipts', receiptRoutes);
app.get('/api/suppliers', getSuppliers);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Server đang chạy tại http://localhost:${PORT}`);
  });
}

export default app;