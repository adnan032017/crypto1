const express = require('express');
const Trade = require('../models/Trade');
const auth = require('../middleware/auth');

const router = express.Router();

// Get user trades
router.get('/', auth, async (req, res) => {
  try {
    const trades = await Trade.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(100);
    res.json(trades);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create trade order (simulated)
router.post('/order', auth, async (req, res) => {
  try {
    const { symbol, type, amount, price, exchange } = req.body;

    const trade = new Trade({
      userId: req.user._id,
      symbol: symbol.toUpperCase(),
      type: type.toUpperCase(),
      amount,
      price,
      total: amount * price,
      exchange,
      status: 'COMPLETED', // Simulated - in real app this would be PENDING
      orderId: `ORDER_${Date.now()}`
    });

    await trade.save();
    res.json(trade);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;