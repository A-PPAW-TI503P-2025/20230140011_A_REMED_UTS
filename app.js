const express = require('express');
const cors = require('cors');
const { syncDB } = require('./models');
const apiRoutes = require('./routes/api');

const app = express();

app.use(cors());
app.use(express.json()); // Supaya bisa baca JSON

app.use('/api', apiRoutes); // Semua URL diawali /api

// Jalankan server di port 3000
app.listen(3000, async () => {
    console.log('Server jalan di port 3000...');
    await syncDB(); // Generate tabel otomatis saat dijalankan
});