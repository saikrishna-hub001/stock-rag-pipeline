const fetch = require('node-fetch');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const STOCKS = ['AAPL', 'MSFT', 'NVDA', 'GOOGL', 'AMZN'];

  try {
    const results = {};

    await Promise.all(STOCKS.map(async (symbol) => {
      try {
        const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}?interval=1m&range=1d`;
        const response = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            'Accept': 'application/json'
          }
        });
        const data = await response.json();
        const meta = data?.chart?.result?.[0]?.meta;

        if (meta) {
          results[symbol] = {
            price: parseFloat(meta.regularMarketPrice?.toFixed(2)),
            prevClose: parseFloat(meta.chartPreviousClose?.toFixed(2)),
            high: parseFloat(meta.regularMarketDayHigh?.toFixed(2)),
            low: parseFloat(meta.regularMarketDayLow?.toFixed(2)),
            volume: meta.regularMarketVolume,
            marketState: meta.marketState // REGULAR, PRE, POST, CLOSED
          };
        }
      } catch (e) {
        // fallback to null if one stock fails
        results[symbol] = null;
      }
    }));

    res.json({ 
      success: true, 
      data: results, 
      timestamp: new Date().toISOString(),
      source: 'Yahoo Finance'
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
