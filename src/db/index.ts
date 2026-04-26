import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  host:     process.env.DB_HOST,
  port:     Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

pool.connect((err, _client, release) => {
  if (err) {
    console.error('❌ Không thể kết nối PostgreSQL:', err.message);
  } else {
    console.log('✅ Kết nối PostgreSQL thành công');
    release();
  }
});

export default pool;