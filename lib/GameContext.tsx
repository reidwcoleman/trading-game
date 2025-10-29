'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Portfolio, Stock, User, PlanType, FamilyPlan } from './types';
import { MOCK_STOCKS, updateStockPrices } from './stockData';
import { createPortfolio, buyStock as buyStockFn, sellStock as sellStockFn } from './portfolio';

interface GameContextType {
  user: User | null;
  portfolio: Portfolio | null;
  familyPlan: FamilyPlan | null;
  stocks: Stock[];
  initializeGame: (name: string, planType: PlanType, familyName?: string) => void;
  buyStock: (stock: Stock, shares: number) => { success: boolean; error?: string };
  sellStock: (stock: Stock, shares: number) => { success: boolean; error?: string };
  resetGame: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);
  const [familyPlan, setFamilyPlan] = useState<FamilyPlan | null>(null);
  const [stocks, setStocks] = useState<Stock[]>(MOCK_STOCKS);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('tradingGame_user');
    const savedPortfolio = localStorage.getItem('tradingGame_portfolio');
    const savedFamily = localStorage.getItem('tradingGame_family');

    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedPortfolio) setPortfolio(JSON.parse(savedPortfolio));
    if (savedFamily) setFamilyPlan(JSON.parse(savedFamily));
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    if (user) localStorage.setItem('tradingGame_user', JSON.stringify(user));
    if (portfolio) localStorage.setItem('tradingGame_portfolio', JSON.stringify(portfolio));
    if (familyPlan) localStorage.setItem('tradingGame_family', JSON.stringify(familyPlan));
  }, [user, portfolio, familyPlan]);

  // Update stock prices every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setStocks(prev => updateStockPrices(prev));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const initializeGame = (name: string, planType: PlanType, familyName?: string) => {
    const userId = Date.now().toString();
    const newUser: User = {
      id: userId,
      name,
      planType,
      familyId: planType === 'family' ? `family_${userId}` : undefined
    };

    const newPortfolio = createPortfolio(`portfolio_${userId}`, `${name}'s Portfolio`);

    setUser(newUser);
    setPortfolio(newPortfolio);

    if (planType === 'family' && familyName) {
      const newFamily: FamilyPlan = {
        id: `family_${userId}`,
        name: familyName,
        members: [newUser],
        portfolios: [newPortfolio]
      };
      setFamilyPlan(newFamily);
    }
  };

  const buyStock = (stock: Stock, shares: number) => {
    if (!portfolio) return { success: false, error: 'No portfolio found' };

    const result = buyStockFn(portfolio, stock, shares);
    if (result.success && result.portfolio) {
      setPortfolio(result.portfolio);
    }
    return result;
  };

  const sellStock = (stock: Stock, shares: number) => {
    if (!portfolio) return { success: false, error: 'No portfolio found' };

    const result = sellStockFn(portfolio, stock, shares);
    if (result.success && result.portfolio) {
      setPortfolio(result.portfolio);
    }
    return result;
  };

  const resetGame = () => {
    setUser(null);
    setPortfolio(null);
    setFamilyPlan(null);
    localStorage.removeItem('tradingGame_user');
    localStorage.removeItem('tradingGame_portfolio');
    localStorage.removeItem('tradingGame_family');
  };

  return (
    <GameContext.Provider value={{
      user,
      portfolio,
      familyPlan,
      stocks,
      initializeGame,
      buyStock,
      sellStock,
      resetGame
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}
