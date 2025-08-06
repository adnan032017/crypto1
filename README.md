# Cryptocurrency Portfolio Analytics and Trading Platform

A comprehensive web-based platform for managing cryptocurrency portfolios, real-time analytics, and simulated trading.

## Project Team
- **A-219** Mandape Gaurav Panjabrao
- **A-224** Khan Hamza Mubarak  
- **A-231** Khade Atul Ambadas
- **A-235** Mahamuni Ratnadeep Rajabhau

## Features

### Core Functionality
- 🔐 **User Authentication** - Secure registration and login system
- 📊 **Portfolio Management** - Track holdings across multiple exchanges
- 📈 **Real-time Analytics** - Live price tracking and performance metrics
- 💹 **Trading Simulation** - Practice trading with real market data
- 📱 **Responsive Design** - Mobile-friendly interface

### Technical Features
- Real-time cryptocurrency price tracking via CoinGecko API
- Portfolio performance analytics with interactive charts
- Multi-exchange support (Coinbase, Binance, Kraken)
- Secure JWT-based authentication
- MongoDB database with comprehensive data models

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcrypt** - Password hashing

### Frontend  
- **React.js** - UI framework
- **Bootstrap** - CSS framework
- **Chart.js** - Data visualization
- **Axios** - HTTP client

### APIs
- **CoinGecko API** - Cryptocurrency market data
- **Coinbase API** - Exchange integration (planned)

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### 1. Clone the Repository
```bash
git clone <repository-url>
cd crypto-portfolio-platform
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your configuration

# Seed the database
npm run seed

# Start the backend server
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Start the frontend development server
npm start
```

### 4. MongoDB Setup

#### Option A: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service:
```bash
# Windows
net start MongoDB

# macOS (with Homebrew)
brew services start mongodb-community

# Linux (Ubuntu)
sudo systemctl start mongod
```

#### Option B: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/atlas
2. Create new cluster
3. Get connection string and update `MONGODB_URI` in `.env`

### 5. Database Seeding
```bash
cd backend
npm run seed
```

This will create sample users and data:
- **Demo User**: demo@example.com / demo123
- **Gaurav**: gaurav@example.com / password123
- **Hamza**: hamza@example.com / password123

### 6. Docker Setup (Alternative)
```bash
# Run with Docker Compose
docker-compose up -d

# Seed the database
docker-compose exec backend npm run seed
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user

### Portfolio Management
- `GET /api/portfolio` - Get user portfolio
- `POST /api/portfolio/holdings` - Add holding
- `PUT /api/portfolio/holdings/:symbol` - Update holding
- `DELETE /api/portfolio/holdings/:symbol` - Delete holding

### Trading
- `GET /api/trading` - Get trade history
- `POST /api/trading/order` - Place trade order

### Cryptocurrency Data
- `GET /api/crypto/prices` - Get current prices
- `GET /api/crypto/market` - Get market data
- `GET /api/crypto/info/:symbol` - Get crypto information

## Usage

1. **Register/Login** - Create account or use demo credentials
2. **Add Holdings** - Input your cryptocurrency positions
3. **View Dashboard** - Monitor portfolio performance and market data
4. **Manage Portfolio** - Add, edit, or remove holdings
5. **Simulate Trading** - Practice buying and selling cryptocurrencies

## Project Structure
```
crypto-portfolio-platform/
├── backend/
│   ├── config/          # Database and app configuration
│   ├── models/          # MongoDB models
│   ├── routes/          # API route handlers
│   ├── middleware/      # Custom middleware
│   ├── services/        # External service integrations
│   ├── seeders/         # Database seeding scripts
│   └── server.js        # Main server file
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── services/    # API service layer
│   │   └── utils/       # Utility functions
└── README.md
```

## Security Features
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Rate limiting
- CORS protection
- Helmet security headers

## Future Enhancements
- Real trading API integration
- Advanced charting and technical indicators
- Portfolio alerts and notifications
- Social trading features
- Mobile app development
- AI-powered investment insights

## Contributing
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## License
This project is for educational purposes as part of academic coursework.

## Support
For issues and questions, please create an issue in the repository or contact the development team.
