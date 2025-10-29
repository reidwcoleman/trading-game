'use client';

import { Portfolio, Stock } from '@/lib/types';
import { calculatePortfolioValue, calculateGainLoss } from '@/lib/portfolio';

interface PortfolioViewProps {
  portfolio: Portfolio;
  stocks: Stock[];
}

export default function PortfolioView({ portfolio, stocks }: PortfolioViewProps) {
  const totalValue = calculatePortfolioValue(portfolio, stocks);
  const { amount: gainLossAmount, percentage: gainLossPercent } = calculateGainLoss(portfolio, stocks);

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-card rounded-xl p-6 border border-secondary">
          <div className="text-foreground/70 text-sm mb-2">Total Portfolio Value</div>
          <div className="text-3xl font-bold text-accent">
            ${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        <div className="bg-card rounded-xl p-6 border border-secondary">
          <div className="text-foreground/70 text-sm mb-2">Cash Balance</div>
          <div className="text-3xl font-bold">
            ${portfolio.cash.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </div>
        </div>

        <div className="bg-card rounded-xl p-6 border border-secondary">
          <div className="text-foreground/70 text-sm mb-2">Gain/Loss</div>
          <div className={`text-3xl font-bold ${gainLossAmount >= 0 ? 'text-success' : 'text-danger'}`}>
            {gainLossAmount >= 0 ? '+' : ''}${gainLossAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            <span className="text-lg ml-2">({gainLossPercent >= 0 ? '+' : ''}{gainLossPercent.toFixed(2)}%)</span>
          </div>
        </div>
      </div>

      {/* Positions */}
      <div className="bg-card rounded-xl p-6 border border-secondary">
        <h2 className="text-2xl font-bold mb-6">Your Positions</h2>
        {portfolio.positions.length === 0 ? (
          <p className="text-foreground/60 text-center py-8">
            No positions yet. Start trading to build your portfolio!
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-secondary">
                  <th className="text-left py-3 px-2">Symbol</th>
                  <th className="text-right py-3 px-2">Shares</th>
                  <th className="text-right py-3 px-2">Avg Price</th>
                  <th className="text-right py-3 px-2">Current Price</th>
                  <th className="text-right py-3 px-2">Total Value</th>
                  <th className="text-right py-3 px-2">Gain/Loss</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.positions.map((position) => {
                  const stock = stocks.find(s => s.symbol === position.symbol);
                  if (!stock) return null;

                  const currentValue = stock.price * position.shares;
                  const costBasis = position.avgPrice * position.shares;
                  const gainLoss = currentValue - costBasis;
                  const gainLossPercent = (gainLoss / costBasis) * 100;

                  return (
                    <tr key={position.symbol} className="border-b border-secondary/50 hover:bg-secondary/30">
                      <td className="py-4 px-2">
                        <div className="font-bold text-accent">{position.symbol}</div>
                        <div className="text-sm text-foreground/60">{stock.name}</div>
                      </td>
                      <td className="py-4 px-2 text-right font-mono">
                        {position.shares}
                      </td>
                      <td className="py-4 px-2 text-right font-mono">
                        ${position.avgPrice.toFixed(2)}
                      </td>
                      <td className="py-4 px-2 text-right font-mono">
                        ${stock.price.toFixed(2)}
                      </td>
                      <td className="py-4 px-2 text-right font-mono">
                        ${currentValue.toFixed(2)}
                      </td>
                      <td className={`py-4 px-2 text-right font-mono ${
                        gainLoss >= 0 ? 'text-success' : 'text-danger'
                      }`}>
                        {gainLoss >= 0 ? '+' : ''}${gainLoss.toFixed(2)}
                        <div className="text-sm">
                          ({gainLossPercent >= 0 ? '+' : ''}{gainLossPercent.toFixed(2)}%)
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Recent Transactions */}
      <div className="bg-card rounded-xl p-6 border border-secondary">
        <h2 className="text-2xl font-bold mb-6">Recent Transactions</h2>
        {portfolio.transactions.length === 0 ? (
          <p className="text-foreground/60 text-center py-8">
            No transactions yet
          </p>
        ) : (
          <div className="space-y-3">
            {portfolio.transactions.slice(-10).reverse().map((transaction) => (
              <div
                key={transaction.id}
                className="flex justify-between items-center p-4 bg-secondary/30 rounded-lg"
              >
                <div className="flex items-center gap-4">
                  <span className={`px-3 py-1 rounded font-semibold text-sm ${
                    transaction.type === 'buy'
                      ? 'bg-success/20 text-success'
                      : 'bg-danger/20 text-danger'
                  }`}>
                    {transaction.type.toUpperCase()}
                  </span>
                  <div>
                    <div className="font-bold">{transaction.symbol}</div>
                    <div className="text-sm text-foreground/60">
                      {transaction.shares} shares @ ${transaction.price.toFixed(2)}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono">
                    ${(transaction.shares * transaction.price).toFixed(2)}
                  </div>
                  <div className="text-sm text-foreground/60">
                    {new Date(transaction.timestamp).toLocaleString()}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
