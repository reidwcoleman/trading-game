'use client';

import { FamilyPlan, Stock } from '@/lib/types';
import { calculatePortfolioValue, calculateGainLoss } from '@/lib/portfolio';

interface FamilyLeaderboardProps {
  familyPlan: FamilyPlan;
  stocks: Stock[];
}

export default function FamilyLeaderboard({ familyPlan, stocks }: FamilyLeaderboardProps) {
  const rankings = familyPlan.portfolios.map((portfolio, index) => {
    const totalValue = calculatePortfolioValue(portfolio, stocks);
    const { amount, percentage } = calculateGainLoss(portfolio, stocks);
    const member = familyPlan.members[index];

    return {
      name: member?.name || portfolio.name,
      totalValue,
      gainLoss: amount,
      gainLossPercent: percentage,
      portfolio
    };
  }).sort((a, b) => b.totalValue - a.totalValue);

  return (
    <div className="bg-card rounded-xl p-6 border border-secondary">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{familyPlan.name} - Leaderboard</h2>
        <div className="text-accent font-semibold">
          {familyPlan.members.length} {familyPlan.members.length === 1 ? 'Member' : 'Members'}
        </div>
      </div>

      <div className="space-y-3">
        {rankings.map((rank, index) => (
          <div
            key={rank.portfolio.id}
            className={`p-4 rounded-lg flex items-center gap-4 ${
              index === 0 ? 'bg-accent/20 border-2 border-accent' : 'bg-secondary/30'
            }`}
          >
            <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${
              index === 0 ? 'bg-accent text-primary' :
              index === 1 ? 'bg-foreground/20 text-foreground' :
              index === 2 ? 'bg-foreground/10 text-foreground' :
              'bg-secondary text-foreground/60'
            }`}>
              {index === 0 ? '🏆' : index + 1}
            </div>

            <div className="flex-1">
              <div className="font-bold text-lg">{rank.name}</div>
              <div className="text-sm text-foreground/60">
                Portfolio Value: <span className="font-mono">${rank.totalValue.toLocaleString()}</span>
              </div>
            </div>

            <div className="text-right">
              <div className={`font-bold font-mono ${
                rank.gainLoss >= 0 ? 'text-success' : 'text-danger'
              }`}>
                {rank.gainLoss >= 0 ? '+' : ''}${rank.gainLoss.toFixed(2)}
              </div>
              <div className={`text-sm font-mono ${
                rank.gainLoss >= 0 ? 'text-success' : 'text-danger'
              }`}>
                {rank.gainLossPercent >= 0 ? '+' : ''}{rank.gainLossPercent.toFixed(2)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
