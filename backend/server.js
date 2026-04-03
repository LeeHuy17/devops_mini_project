const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// 1. CẤU HÌNH KẾT NỐI (Lấy từ .env)
const db = mysql.createConnection({
  host: process.env.DB_HOST,      // Lấy trực tiếp từ .env
  user: process.env.DB_USER,      // Lấy trực tiếp từ .env
  password: process.env.DB_PASSWORD, // Lấy trực tiếp từ .env
  database: process.env.DB_NAME,  // Lấy trực tiếp từ .env
  // Thêm dòng này để xử lý các vấn đề về authentication plugin nếu cần
  decimalNumbers: true 
});

db.connect(err => {
  if (err) {
    console.error('❌ Database connection error:', err.message);
    return;
  }
  console.log('✅ Connected to MySQL Database');
});

// 2. API GET: Lấy danh sách sản phẩm
app.get('/api/products', (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// 3. API POST: Thêm sản phẩm mới
app.post('/api/products', (req, res) => {
  const { name, price } = req.body;
  const sql = "INSERT INTO products (name, price) VALUES (?, ?)";
  db.query(sql, [name, price], (err, result) => {
    if (err) return res.status(400).json(err);
    res.status(201).json({ id: result.insertId, name, price });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));