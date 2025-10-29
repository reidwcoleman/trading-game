'use client';

import { useState, useEffect } from 'react';
import { Stock, Portfolio } from '@/lib/types';

interface TradingModalProps {
  stock: Stock | null;
  action: 'buy' | 'sell';
  portfolio: Portfolio;
  onClose: () => void;
  onTrade: (stock: Stock, shares: number) => { success: boolean; error?: string };
}

export default function TradingModal({ stock, action, portfolio, onClose, onTrade }: TradingModalProps) {
  const [shares, setShares] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    setShares(1);
    setError('');
  }, [stock, action]);

  if (!stock) return null;

  const position = portfolio.positions.find(p => p.symbol === stock.symbol);
  const maxBuyShares = Math.floor(portfolio.cash / stock.price);
  const maxSellShares = position?.shares || 0;
  const totalCost = stock.price * shares;

  const handleTrade = () => {
    setError('');
    const result = onTrade(stock, shares);
    if (result.success) {
      onClose();
    } else if (result.error) {
      setError(result.error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div className="bg-card rounded-xl p-8 max-w-md w-full border border-secondary" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-accent">{action === 'buy' ? 'Buy' : 'Sell'} {stock.symbol}</h2>
            <p className="text-foreground/70">{stock.name}</p>
          </div>
          <button
            onClick={onClose}
            className="text-foreground/60 hover:text-foreground text-2xl leading-none"
          >
            ×
          </button>
        </div>

        <div className="space-y-6">
          <div className="bg-secondary/30 rounded-lg p-4">
            <div className="flex justify-between mb-2">
              <span className="text-foreground/70">Current Price</span>
              <span className="font-mono font-bold">${stock.price.toFixed(2)}</span>
            </div>
            {action === 'buy' && (
              <div className="flex justify-between">
                <span className="text-foreground/70">Available Cash</span>
                <span className="font-mono">${portfolio.cash.toFixed(2)}</span>
              </div>
            )}
            {action === 'sell' && position && (
              <div className="flex justify-between">
                <span className="text-foreground/70">Shares Owned</span>
                <span className="font-mono">{position.shares}</span>
              </div>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Number of Shares</label>
            <div className="flex gap-2">
              <input
                type="number"
                min="1"
                max={action === 'buy' ? maxBuyShares : maxSellShares}
                value={shares}
                onChange={(e) => setShares(Math.max(1, parseInt(e.target.value) || 1))}
                className="flex-1 px-4 py-3 rounded-lg bg-secondary border border-accent/20 focus:border-accent outline-none font-mono"
              />
              <button
                onClick={() => setShares(action === 'buy' ? maxBuyShares : maxSellShares)}
                className="px-4 py-3 bg-secondary hover:bg-secondary/70 rounded-lg font-semibold transition-colors"
              >
                Max
              </button>
            </div>
            <p className="text-sm text-foreground/60 mt-1">
              Max: {action === 'buy' ? maxBuyShares : maxSellShares} shares
            </p>
          </div>

          <div className="bg-secondary/30 rounded-lg p-4">
            <div className="flex justify-between text-lg">
              <span className="font-semibold">Total {action === 'buy' ? 'Cost' : 'Proceeds'}</span>
              <span className="font-mono font-bold text-accent">${totalCost.toFixed(2)}</span>
            </div>
          </div>

          {error && (
            <div className="bg-danger/20 border border-danger/50 rounded-lg p-4 text-danger">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-secondary hover:bg-secondary/70 rounded-lg font-semibold transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleTrade}
              disabled={
                shares < 1 ||
                (action === 'buy' && totalCost > portfolio.cash) ||
                (action === 'sell' && shares > maxSellShares)
              }
              className={`flex-1 py-3 rounded-lg font-semibold transition-colors ${
                action === 'buy'
                  ? 'bg-success hover:bg-success/80 text-white disabled:bg-success/50'
                  : 'bg-danger hover:bg-danger/80 text-white disabled:bg-danger/50'
              } disabled:cursor-not-allowed`}
            >
              {action === 'buy' ? 'Buy' : 'Sell'} {shares} {shares === 1 ? 'Share' : 'Shares'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
