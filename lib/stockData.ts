import { Stock } from './types';

// Mock stock data with realistic prices and movements
export const MOCK_STOCKS: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 178.42,
    change: 2.34,
    changePercent: 1.33,
    volume: 52847392
  },
  {
    symbol: 'GOOGL',
    name: 'Alphabet Inc.',
    price: 139.67,
    change: -1.23,
    changePercent: -0.87,
    volume: 23456789
  },
  {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 378.91,
    change: 4.56,
    changePercent: 1.22,
    volume: 19876543
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com Inc.',
    price: 145.23,
    change: -0.89,
    changePercent: -0.61,
    volume: 41234567
  },
  {
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 242.84,
    change: 7.21,
    changePercent: 3.06,
    volume: 98765432
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: 495.22,
    change: 12.45,
    changePercent: 2.58,
    volume: 34567890
  },
  {
    symbol: 'META',
    name: 'Meta Platforms Inc.',
    price: 312.45,
    change: -3.21,
    changePercent: -1.02,
    volume: 15678901
  },
  {
    symbol: 'JPM',
    name: 'JPMorgan Chase & Co.',
    price: 156.78,
    change: 1.89,
    changePercent: 1.22,
    volume: 8765432
  },
  {
    symbol: 'V',
    name: 'Visa Inc.',
    price: 267.34,
    change: 2.67,
    changePercent: 1.01,
    volume: 5678901
  },
  {
    symbol: 'WMT',
    name: 'Walmart Inc.',
    price: 167.89,
    change: -0.45,
    changePercent: -0.27,
    volume: 7890123
  },
];

// Simulate price changes for realistic stock movement
export function updateStockPrices(stocks: Stock[]): Stock[] {
  return stocks.map(stock => {
    // Random price change between -2% and +2%
    const changePercent = (Math.random() - 0.5) * 4;
    const change = stock.price * (changePercent / 100);
    const newPrice = stock.price + change;

    return {
      ...stock,
      price: parseFloat(newPrice.toFixed(2)),
      change: parseFloat(change.toFixed(2)),
      changePercent: parseFloat(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 50000000) + 5000000
    };
  });
}

export function getStockBySymbol(symbol: string, stocks: Stock[]): Stock | undefined {
  return stocks.find(s => s.symbol === symbol);
}
