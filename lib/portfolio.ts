import { Portfolio, Position, Transaction, Stock } from './types';

const STARTING_BALANCE = 100000;

export function createPortfolio(id: string, name: string): Portfolio {
  return {
    id,
    name,
    cash: STARTING_BALANCE,
    positions: [],
    transactions: [],
    startingBalance: STARTING_BALANCE
  };
}

export function buyStock(
  portfolio: Portfolio,
  stock: Stock,
  shares: number
): { success: boolean; portfolio?: Portfolio; error?: string } {
  const totalCost = stock.price * shares;

  if (totalCost > portfolio.cash) {
    return { success: false, error: 'Insufficient funds' };
  }

  const transaction: Transaction = {
    id: Date.now().toString(),
    symbol: stock.symbol,
    type: 'buy',
    shares,
    price: stock.price,
    timestamp: Date.now()
  };

  const existingPosition = portfolio.positions.find(p => p.symbol === stock.symbol);

  let newPositions: Position[];
  if (existingPosition) {
    const totalShares = existingPosition.shares + shares;
    const totalValue = (existingPosition.avgPrice * existingPosition.shares) + (stock.price * shares);
    newPositions = portfolio.positions.map(p =>
      p.symbol === stock.symbol
        ? { ...p, shares: totalShares, avgPrice: totalValue / totalShares }
        : p
    );
  } else {
    newPositions = [...portfolio.positions, {
      symbol: stock.symbol,
      shares,
      avgPrice: stock.price
    }];
  }

  return {
    success: true,
    portfolio: {
      ...portfolio,
      cash: portfolio.cash - totalCost,
      positions: newPositions,
      transactions: [...portfolio.transactions, transaction]
    }
  };
}

export function sellStock(
  portfolio: Portfolio,
  stock: Stock,
  shares: number
): { success: boolean; portfolio?: Portfolio; error?: string } {
  const position = portfolio.positions.find(p => p.symbol === stock.symbol);

  if (!position) {
    return { success: false, error: 'No position in this stock' };
  }

  if (position.shares < shares) {
    return { success: false, error: 'Insufficient shares' };
  }

  const transaction: Transaction = {
    id: Date.now().toString(),
    symbol: stock.symbol,
    type: 'sell',
    shares,
    price: stock.price,
    timestamp: Date.now()
  };

  const totalProceeds = stock.price * shares;
  const newPositions = position.shares === shares
    ? portfolio.positions.filter(p => p.symbol !== stock.symbol)
    : portfolio.positions.map(p =>
        p.symbol === stock.symbol
          ? { ...p, shares: p.shares - shares }
          : p
      );

  return {
    success: true,
    portfolio: {
      ...portfolio,
      cash: portfolio.cash + totalProceeds,
      positions: newPositions,
      transactions: [...portfolio.transactions, transaction]
    }
  };
}

export function calculatePortfolioValue(portfolio: Portfolio, stocks: Stock[]): number {
  const positionsValue = portfolio.positions.reduce((total, position) => {
    const stock = stocks.find(s => s.symbol === position.symbol);
    return total + (stock ? stock.price * position.shares : 0);
  }, 0);

  return portfolio.cash + positionsValue;
}

export function calculateGainLoss(portfolio: Portfolio, stocks: Stock[]): {
  amount: number;
  percentage: number;
} {
  const currentValue = calculatePortfolioValue(portfolio, stocks);
  const amount = currentValue - portfolio.startingBalance;
  const percentage = (amount / portfolio.startingBalance) * 100;

  return { amount, percentage };
}
