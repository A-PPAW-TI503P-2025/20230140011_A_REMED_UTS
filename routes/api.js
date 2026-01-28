const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const borrowController = require('../controllers/borrowController');
const { checkRole } = require('../middleware/authMiddleware');

// Public (Semua bisa akses)
router.get('/books', bookController.getAllBooks);

// Admin Only (Harus pakai header x-user-role: admin)
router.post('/books', checkRole('admin'), bookController.createBook);

// User Only (Harus pakai header x-user-role: user)
router.post('/borrow', checkRole('user'), borrowController.borrowBook);

module.exports = router;