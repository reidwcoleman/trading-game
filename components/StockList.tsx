'use client';

import { Stock } from '@/lib/types';

interface StockListProps {
  stocks: Stock[];
  onSelectStock: (stock: Stock, action: 'buy' | 'sell') => void;
}

export default function StockList({ stocks, onSelectStock }: StockListProps) {
  return (
    <div className="bg-card rounded-xl p-6 border border-secondary">
      <h2 className="text-2xl font-bold mb-6">Available Stocks</h2>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-secondary">
              <th className="text-left py-3 px-2">Symbol</th>
              <th className="text-left py-3 px-2">Company</th>
              <th className="text-right py-3 px-2">Price</th>
              <th className="text-right py-3 px-2">Change</th>
              <th className="text-right py-3 px-2">Volume</th>
              <th className="text-right py-3 px-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {stocks.map((stock) => (
              <tr key={stock.symbol} className="border-b border-secondary/50 hover:bg-secondary/30">
                <td className="py-4 px-2">
                  <span className="font-bold text-accent">{stock.symbol}</span>
                </td>
                <td className="py-4 px-2 text-sm">{stock.name}</td>
                <td className="py-4 px-2 text-right font-mono">
                  ${stock.price.toFixed(2)}
                </td>
                <td className={`py-4 px-2 text-right font-mono ${
                  stock.changePercent >= 0 ? 'text-success' : 'text-danger'
                }`}>
                  {stock.changePercent >= 0 ? '+' : ''}
                  {stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
                </td>
                <td className="py-4 px-2 text-right text-sm text-foreground/70">
                  {(stock.volume / 1000000).toFixed(1)}M
                </td>
                <td className="py-4 px-2 text-right">
                  <div className="flex gap-2 justify-end">
                    <button
                      onClick={() => onSelectStock(stock, 'buy')}
                      className="px-3 py-1 bg-success hover:bg-success/80 text-white rounded text-sm font-semibold transition-colors"
                    >
                      Buy
                    </button>
                    <button
                      onClick={() => onSelectStock(stock, 'sell')}
                      className="px-3 py-1 bg-danger hover:bg-danger/80 text-white rounded text-sm font-semibold transition-colors"
                    >
                      Sell
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
