export async function fetchStockData(ticker) {
  console.log(`Fetching mock data for ${ticker}`);
  // Return fake metrics for offline use
  const mockData = {
    ticker,
    name: ticker.toUpperCase(),
    price: (100 + Math.random() * 50).toFixed(2),
    peRatio: (10 + Math.random() * 20).toFixed(1),
    rsi: (40 + Math.random() * 30).toFixed(1),
    movingAvg50: (90 + Math.random() * 20).toFixed(2),
  };
  return mockData;
}
