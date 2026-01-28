const sequelize = require('../config/database');
const Book = require('./Book');
const BorrowLog = require('./BorrowLog');

const syncDB = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync({ alter: true }); 
        console.log('Database & Tabel siap!');
    } catch (error) {
        console.error('Gagal konek database:', error);
    }
};

module.exports = { sequelize, Book, BorrowLog, syncDB };