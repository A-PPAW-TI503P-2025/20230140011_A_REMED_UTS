const { Book } = require('../models');

exports.getAllBooks = async (req, res) => {
    const books = await Book.findAll();
    res.json(books);
};

exports.createBook = async (req, res) => {
    try {
        const { title, author, stock } = req.body;
        const newBook = await Book.create({ title, author, stock });
        res.status(201).json(newBook);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};