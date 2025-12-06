// config/database.js - GANTI SELURUH KONTEN FILE INI

const { Pool } = require('pg');
require('dotenv').config();

// 🆕 Gunakan DATABASE_URL jika tersedia (untuk Vercel/Production)
// Jika tidak, fallback ke koneksi lokal (jika ada setup lokal)
const connectionConfig = process.env.DATABASE_URL
    ? {
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false // Diperlukan jika Neon menggunakan SSL (direkomendasikan)
        }
    }
    : {
        user: process.env.DB_USER || 'postgres',
        host: process.env.DB_HOST || 'localhost',
        database: process.env.DB_NAME || 'simanja_db',
        password: process.env.DB_PASSWORD || 'password',
        port: process.env.DB_PORT || 5432,
    };

const pool = new Pool(connectionConfig);

// Test connection
pool.on('connect', () => {
  console.log('✅ Connected to PostgreSQL database');
});

pool.on('error', (err) => {
  console.error('❌ Database connection error:', err);
});

module.exports = {
  query: (text, params) => pool.query(text, params),
  pool
};