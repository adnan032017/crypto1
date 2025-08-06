const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const Portfolio = require('../models/Portfolio');
const Trade = require('../models/Trade');

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/crypto_portfolio', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected for seeding...');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exit(1);
  }
};

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    await Portfolio.deleteMany({});
    await Trade.deleteMany({});
    
    console.log('Cleared existing data...');

    // Create sample users
    const users = [
      {
        name: 'Gaurav Mandape',
        email: 'gaurav@example.com',
        password: 'password123',
        preferences: {
          currency: 'USD',
          theme: 'dark'
        }
      },
      {
        name: 'Hamza Khan',
        email: 'hamza@example.com',
        password: 'password123',
        preferences: {
          currency: 'USD',
          theme: 'light'
        }
      },
      {
        name: 'Atul Khade',
        email: 'atul@example.com',
        password: 'password123'
      },
      {
        name: 'Ratnadeep Mahamuni',
        email: 'ratnadeep@example.com',
        password: 'password123'
      },
      {
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'demo123'
      }
    ];

    // Hash passwords and create users
    const createdUsers = [];
    for (const userData of users) {
      const salt = await bcrypt.genSalt(12);
      userData.password = await bcrypt.hash(userData.password, salt);
      const user = new User(userData);
      await user.save();
      createdUsers.push(user);
    }

    console.log('Created users...');

    // Create sample portfolios
    const portfolios = [
      {
        userId: createdUsers[0]._id,
        holdings: [
          {
            symbol: 'BTC',
            name: 'Bitcoin',
            amount: 0.5,
            averagePrice: 45000,
            currentPrice: 47000,
            exchange: 'Coinbase'
          },
          {
            symbol: 'ETH',
            name: 'Ethereum',
            amount: 2.5,
            averagePrice: 3200,
            currentPrice: 3400,
            exchange: 'Binance'
          },
          {
            symbol: 'ADA',
            name: 'Cardano',
            amount: 1000,
            averagePrice: 1.2,
            currentPrice: 1.35,
            exchange: 'Coinbase'
          }
        ]
      },
      {
        userId: createdUsers[1]._id,
        holdings: [
          {
            symbol: 'BTC',
            name: 'Bitcoin',
            amount: 0.25,
            averagePrice: 46000,
            currentPrice: 47000,
            exchange: 'Binance'
          },
          {
            symbol: 'DOT',
            name: 'Polkadot',
            amount: 50,
            averagePrice: 25,
            currentPrice: 28,
            exchange: 'Coinbase'
          }
        ]
      },
      {
        userId: createdUsers[4]._id, // Demo user
        holdings: [
          {
            symbol: 'BTC',
            name: 'Bitcoin',
            amount: 1.0,
            averagePrice: 40000,
            currentPrice: 47000,
            exchange: 'Coinbase'
          },
          {
            symbol: 'ETH',
            name: 'Ethereum',
            amount: 5,
            averagePrice: 2800,
            currentPrice: 3400,
            exchange: 'Binance'
          },
          {
            symbol: 'ADA',
            name: 'Cardano',
            amount: 500,
            averagePrice: 1.0,
            currentPrice: 1.35,
            exchange: 'Coinbase'
          },
          {
            symbol: 'LINK',
            name: 'Chainlink',
            amount: 25,
            averagePrice: 22,
            currentPrice: 25,
            exchange: 'Binance'
          }
        ]
      }
    ];

    for (const portfolioData of portfolios) {
      const portfolio = new Portfolio(portfolioData);
      portfolio.calculateMetrics();
      await portfolio.save();
    }

    console.log('Created portfolios...');

    // Create sample trades
    const trades = [
      {
        userId: createdUsers[0]._id,
        symbol: 'BTC',
        type: 'BUY',
        amount: 0.5,
        price: 45000,
        total: 22500,
        exchange: 'Coinbase',
        status: 'COMPLETED',
        orderId: 'ORDER_1001'
      },
      {
        userId: createdUsers[0]._id,
        symbol: 'ETH',
        type: 'BUY',
        amount: 2.5,
        price: 3200,
        total: 8000,
        exchange: 'Binance',
        status: 'COMPLETED',
        orderId: 'ORDER_1002'
      },
      {
        userId: createdUsers[1]._id,
        symbol: 'BTC',
        type: 'BUY',
        amount: 0.25,
        price: 46000,
        total: 11500,
        exchange: 'Binance',
        status: 'COMPLETED',
        orderId: 'ORDER_1003'
      },
      {
        userId: createdUsers[4]._id,
        symbol: 'BTC',
        type: 'BUY',
        amount: 1.0,
        price: 40000,
        total: 40000,
        exchange: 'Coinbase',
        status: 'COMPLETED',
        orderId: 'ORDER_1004'
      },
      {
        userId: createdUsers[4]._id,
        symbol: 'ETH',
        type: 'BUY',
        amount: 5,
        price: 2800,
        total: 14000,
        exchange: 'Binance',
        status: 'COMPLETED',
        orderId: 'ORDER_1005'
      }
    ];

    for (const tradeData of trades) {
      const trade = new Trade(tradeData);
      await trade.save();
    }

    console.log('Created trades...');
    console.log('Database seeded successfully!');
    console.log('\n=== SAMPLE LOGIN CREDENTIALS ===');
    console.log('Demo User: demo@example.com / demo123');
    console.log('Gaurav: gaurav@example.com / password123');
    console.log('Hamza: hamza@example.com / password123');
    console.log('================================\n');

  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

const runSeeder = async () => {
  await connectDB();
  await seedData();
  mongoose.connection.close();
  console.log('Database connection closed.');
  process.exit(0);
};

runSeeder();