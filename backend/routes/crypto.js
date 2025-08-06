const express = require('express');
const cryptoDataService = require('../services/cryptoDataService');

const router = express.Router();

// Get current prices
router.get('/prices', async (req, res) => {
  try {
    const { symbols } = req.query;
    const symbolsArray = symbols ? symbols.split(',') : ['BTC', 'ETH', 'ADA', 'DOT'];
    
    const prices = await cryptoDataService.getCurrentPrices(symbolsArray);
    res.json(prices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get crypto info
router.get('/info/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const info = await cryptoDataService.getCryptoInfo(symbol);
    res.json(info);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get market data
router.get('/market', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const marketData = await cryptoDataService.getMarketData(parseInt(limit));
    res.json(marketData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;