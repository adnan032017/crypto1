module.exports = {
  jwt: {
    secret: process.env.JWT_SECRET || 'your_default_jwt_secret', // Replace with a strong secret in production
    expiresIn: '30d',
  },
  coinbase: {
    apiKey: process.env.COINBASE_API_KEY || '',
    apiSecret: process.env.COINBASE_API_SECRET || '',
    sandbox: process.env.NODE_ENV !== 'production',
  },
  database: {
    uri: process.env.MONGODB_URI || 'mongodb://localhost:27017/crypto_portfolio',
  },
};
