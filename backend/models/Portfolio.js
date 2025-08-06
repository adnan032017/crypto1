const mongoose = require('mongoose');

const holdingSchema = new mongoose.Schema({
  symbol: {
    type: String,
    required: true,
    uppercase: true
  },
  name: String,
  amount: {
    type: Number,
    required: true,
    min: 0
  },
  averagePrice: {
    type: Number,
    required: true,
    min: 0
  },
  currentPrice: {
    type: Number,
    default: 0
  },
  exchange: {
    type: String,
    required: true
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  }
});

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  holdings: [holdingSchema],
  totalValue: {
    type: Number,
    default: 0
  },
  totalInvested: {
    type: Number,
    default: 0
  },
  profitLoss: {
    type: Number,
    default: 0
  },
  profitLossPercentage: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Calculate portfolio metrics
portfolioSchema.methods.calculateMetrics = function() {
  let totalValue = 0;
  let totalInvested = 0;

  this.holdings.forEach(holding => {
    totalValue += holding.amount * holding.currentPrice;
    totalInvested += holding.amount * holding.averagePrice;
  });

  this.totalValue = totalValue;
  this.totalInvested = totalInvested;
  this.profitLoss = totalValue - totalInvested;
  this.profitLossPercentage = totalInvested > 0 ? (this.profitLoss / totalInvested) * 100 : 0;
};

module.exports = mongoose.model('Portfolio', portfolioSchema);