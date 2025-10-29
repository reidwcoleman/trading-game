export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
}

export interface Position {
  symbol: string;
  shares: number;
  avgPrice: number;
}

export interface Transaction {
  id: string;
  symbol: string;
  type: 'buy' | 'sell';
  shares: number;
  price: number;
  timestamp: number;
}

export interface Portfolio {
  id: string;
  name: string;
  cash: number;
  positions: Position[];
  transactions: Transaction[];
  startingBalance: number;
}

export type PlanType = 'personal' | 'family';

export interface User {
  id: string;
  name: string;
  planType: PlanType;
  familyId?: string;
}

export interface FamilyPlan {
  id: string;
  name: string;
  members: User[];
  portfolios: Portfolio[];
}
