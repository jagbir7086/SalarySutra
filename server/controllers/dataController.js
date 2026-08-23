import yahooFinance from "yahoo-finance2"; // ✅ Sahi import tarika

export const getFinanceData = async (req, res) => {
  try {
    const symbols = ["RELIANCE.NS", "ADANIGREEN.NS", "TCS.NS"];

    // ✅ yahooFinance.quote directly call hoga
    const quotes = await Promise.all(
      symbols.map((symbol) => yahooFinance.quote(symbol)),
    );

    const results = quotes.map((quote) => ({
      symbol: quote.symbol, // ✅ symbols[i] ki jagah quote.symbol use karna zyada safe hai
      price: quote.regularMarketPrice,
      change: quote.regularMarketChange,
      percent: quote.regularMarketChangePercent,
    }));

    res.json({ stocks: results });
  } catch (error) {
    console.error("Finance API Error:", error);
    res.status(500).json({ error: "Failed to fetch finance data" });
  }
};
