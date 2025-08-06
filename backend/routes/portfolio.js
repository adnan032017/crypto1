const express = require('express');
const Portfolio = require('../models/Portfolio');
const auth = require('../middleware/auth');
const cryptoDataService = require('../services/cryptoDataService');

const router = express.Router();

// Get user portfolio
router.get('/', auth, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.user._id });
    
    if (!portfolio) {
      portfolio = new Portfolio({ userId: req.user._id, holdings: [] });
      await portfolio.save();
    }

    // Update current prices
    if (portfolio.holdings.length > 0) {
      const symbols = portfolio.holdings.map(h => h.symbol);
      const prices = await cryptoDataService.getCurrentPrices(symbols);
      
      portfolio.holdings.forEach(holding => {
        if (prices[holding.symbol]) {
          holding.currentPrice = prices[holding.symbol];
        }
      });

      portfolio.calculateMetrics();
      await portfolio.save();
    }

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add holding
router.post('/holdings', auth, async (req, res) => {
  try {
    const { symbol, amount, averagePrice, exchange } = req.body;

    let portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      portfolio = new Portfolio({ userId: req.user._id, holdings: [] });
    }

    // Check if holding already exists
    const existingHolding = portfolio.holdings.find(h => h.symbol === symbol.toUpperCase());
    
    if (existingHolding) {
      // Update existing holding
      const totalAmount = existingHolding.amount + amount;
      const totalValue = (existingHolding.amount * existingHolding.averagePrice) + (amount * averagePrice);
      existingHolding.averagePrice = totalValue / totalAmount;
      existingHolding.amount = totalAmount;
    } else {
      // Add new holding
      const cryptoInfo = await cryptoDataService.getCryptoInfo(symbol);
      portfolio.holdings.push({
        symbol: symbol.toUpperCase(),
        name: cryptoInfo?.name || symbol,
        amount,
        averagePrice,
        exchange
      });
    }

    await portfolio.save();
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update holding
router.put('/holdings/:symbol', auth, async (req, res) => {
  try {
    const { symbol } = req.params;
    const { amount, averagePrice } = req.body;

    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    const holding = portfolio.holdings.find(h => h.symbol === symbol.toUpperCase());
    if (!holding) {
      return res.status(404).json({ message: 'Holding not found' });
    }

    holding.amount = amount;
    holding.averagePrice = averagePrice;
    
    await portfolio.save();
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete holding
router.delete('/holdings/:symbol', auth, async (req, res) => {
  try {
    const { symbol } = req.params;

    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    portfolio.holdings = portfolio.holdings.filter(h => h.symbol !== symbol.toUpperCase());
    
    await portfolio.save();
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;