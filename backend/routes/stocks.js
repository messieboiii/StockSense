import express from 'express';
import { fetchStockData } from '../services/stockService.js';
import { getAIRecommendation } from '../services/aiService.js';

const router = express.Router();

router.get('/analyse/:ticker', async (req, res) => {
  try {
    const ticker = req.params.ticker;
    const stockData = await fetchStockData(ticker);
    const aiResult = await getAIRecommendation(stockData);
    res.json({ ...stockData, ...aiResult });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

export default router;
