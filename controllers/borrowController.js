const { Book, BorrowLog } = require('../models');

exports.borrowBook = async (req, res) => {
    try {
        const userId = req.headers['x-user-id']; // Ambil ID dari Header
        const { bookId, latitude, longitude } = req.body; // Ambil Lokasi dari Body

        // Cek stok buku
        const book = await Book.findByPk(bookId);
        if (!book || book.stock < 1) {
            return res.status(400).json({ message: 'Buku habis atau tidak ditemukan' });
        }

        // Kurangi stok
        await book.decrement('stock');

        // Simpan log peminjaman + Lokasi
        const log = await BorrowLog.create({ userId, bookId, latitude, longitude });

        res.json({ message: 'Berhasil pinjam!', data: log });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};