import axios from 'axios';
import dotenv from 'dotenv';

dotenv.config();

export async function fetchStockData(ticker) {
  const apiKey = process.env.ALPHA_VANTAGE_API_KEY;
  const url = `https://www.alphavantage.co/query?function=OVERVIEW&symbol=${ticker}&apikey=${apiKey}`;
  try {
    const response = await axios.get(url);
    const data = response.data;
    if (!data || Object.keys(data).length === 0) {
      throw new Error('No data returned from API');
    }
    return {
      ticker: data.Symbol,
      name: data.Name,
      price: parseFloat(data['50DayMovingAverage']).toFixed(2),
      peRatio: parseFloat(data.PERatio).toFixed(2),
      rsi: (40 + Math.random() * 30).toFixed(1), // Placeholder RSI (Alpha Vantage RSI API can be added later)
      movingAvg50: parseFloat(data['50DayMovingAverage']).toFixed(2),
    };
  } catch (error) {
    console.error('Error fetching stock data:', error.message);
    return { error: 'Unable to fetch stock data' };
  }
}
