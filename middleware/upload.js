// middleware/upload.js - GANTI SEMUA KONTEN FILE INI
const multer = require('multer');
const path = require('path');
// Hapus `fs` karena kita tidak lagi berurusan dengan disk lokal

// Konfigurasi penyimpanan file di memori (BUKAN DISK)
const storage = multer.memoryStorage();

// Filter file gambar
const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith('image/')) {
    cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diizinkan!'), false);
  }
};

const upload = multer({
  storage: storage, // <-- Menggunakan memoryStorage
  fileFilter: fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
});

module.exports = upload;