const axios = require("axios");
const config = require("../config/config");

class CryptoDataService {
  constructor() {
    // this.baseURL = 'https://api.coingecko.com/api/v3';
    this.baseURL = config.external.coingecko.baseUrl;
    this.timeout = config.external.coingecko.timeout;
  }

  async getCurrentPrices(symbols) {
    try {
      const response = await axios.get(`${this.baseURL}/simple/price`, {
        timeout: this.timeout,
        params: {
          ids: symbols.join(","),
          vs_currencies: "usd",
        },
      });
      return response.data;
    } catch (error) {
      if (config.isDevelopment) {
        console.error("🔴 CryptoDataService Error:", error.message);
      }
      // Return mock data for development
      return this.getMockPrices(symbols);
    }
  }
}