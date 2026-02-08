const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.static('public'));

app.get('/api/tiktok', async (req, res) => {
    try {
        const url = req.query.url;
        if (!url) return res.json({ error: "Link mana, Bos?" });
        const response = await axios.get(`https://api.tiklydown.eu.org/api/download?url=${encodeURIComponent(url)}`);
        res.json(response.data);
    } catch (e) {
        res.status(500).json({ error: "Gagal ambil data" });
    }
});

module.exports = app; // Penting buat Vercel
