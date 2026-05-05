const express = require('express');
const router = express.Router();
const Crypto = require('../models/Crypto');
const auth = require('../middleware/auth');

// GET /api/crypto (All Tradable Cryptocurrencies)
router.get('/crypto', async (req, res) => {
    try {
        const cryptos = await Crypto.find();
        res.json(cryptos);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// GET /api/crypto/gainers
router.get('/crypto/gainers', async (req, res) => {
    try {
        // Sort by change24h descending
        const cryptos = await Crypto.find().sort({ change24h: -1 });
        res.json(cryptos);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// GET /api/crypto/new
router.get('/crypto/new', async (req, res) => {
    try {
        // Sort by createdAt descending
        const cryptos = await Crypto.find().sort({ createdAt: -1 });
        res.json(cryptos);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

// POST /api/crypto (Add New Cryptocurrency)
router.post('/crypto', auth, async (req, res) => {
    const { name, symbol, price, image, change24h } = req.body;

    // Optional basic validation
    if(!name || !symbol || !price || !change24h) {
        return res.status(400).json({ message: "Please enter all required fields" });
    }

    try {
        const newCrypto = new Crypto({
            name,
            symbol,
            price,
            image,
            change24h
        });

        const savedCrypto = await newCrypto.save();
        res.status(201).json({ message: 'Cryptocurrency successfully added', crypto: savedCrypto });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
