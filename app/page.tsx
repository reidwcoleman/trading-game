'use client';

import { useState } from 'react';
import { useGame } from '@/lib/GameContext';
import PlanSelection from '@/components/PlanSelection';
import StockList from '@/components/StockList';
import PortfolioView from '@/components/PortfolioView';
import TradingModal from '@/components/TradingModal';
import FamilyLeaderboard from '@/components/FamilyLeaderboard';
import { Stock } from '@/lib/types';

export default function Home() {
  const { user, portfolio, familyPlan, stocks, initializeGame, buyStock, sellStock, resetGame } = useGame();
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [tradeAction, setTradeAction] = useState<'buy' | 'sell'>('buy');
  const [showPortfolio, setShowPortfolio] = useState(true);

  const handleSelectStock = (stock: Stock, action: 'buy' | 'sell') => {
    setSelectedStock(stock);
    setTradeAction(action);
  };

  const handleTrade = (stock: Stock, shares: number) => {
    if (tradeAction === 'buy') {
      return buyStock(stock, shares);
    } else {
      return sellStock(stock, shares);
    }
  };

  if (!user || !portfolio) {
    return <PlanSelection onStart={initializeGame} />;
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome, <span className="text-accent">{user.name}</span>
              </h1>
              <p className="text-foreground/70">
                {user.planType === 'family' ? `${familyPlan?.name} - Family Plan` : 'Personal Plan'}
              </p>
            </div>
            <button
              onClick={resetGame}
              className="px-4 py-2 bg-danger hover:bg-danger/80 text-white rounded-lg font-semibold transition-colors"
            >
              Reset Game
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex gap-4 border-b border-secondary">
            <button
              onClick={() => setShowPortfolio(true)}
              className={`px-6 py-3 font-semibold transition-colors ${
                showPortfolio
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => setShowPortfolio(false)}
              className={`px-6 py-3 font-semibold transition-colors ${
                !showPortfolio
                  ? 'text-accent border-b-2 border-accent'
                  : 'text-foreground/60 hover:text-foreground'
              }`}
            >
              Trade Stocks
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {showPortfolio ? (
            <>
              <PortfolioView portfolio={portfolio} stocks={stocks} />
              {familyPlan && <FamilyLeaderboard familyPlan={familyPlan} stocks={stocks} />}
            </>
          ) : (
            <StockList stocks={stocks} onSelectStock={handleSelectStock} />
          )}
        </div>

        {/* Trading Modal */}
        {selectedStock && (
          <TradingModal
            stock={selectedStock}
            action={tradeAction}
            portfolio={portfolio}
            onClose={() => setSelectedStock(null)}
            onTrade={handleTrade}
          />
        )}
      </div>
    </div>
  );
}
