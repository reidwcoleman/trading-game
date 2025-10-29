'use client';

import { useState } from 'react';
import { PlanType } from '@/lib/types';

interface PlanSelectionProps {
  onStart: (name: string, planType: PlanType, familyName?: string) => void;
}

export default function PlanSelection({ onStart }: PlanSelectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<PlanType>('personal');
  const [userName, setUserName] = useState('');
  const [familyName, setFamilyName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim()) {
      onStart(userName, selectedPlan, selectedPlan === 'family' ? familyName : undefined);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-4xl w-full">
        <h1 className="text-5xl font-bold text-center mb-4">
          <span className="text-accent">Trading Game</span>
        </h1>
        <p className="text-center text-xl mb-12 text-foreground/80">
          Start with $100,000 and build your investment portfolio
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <label className="block text-lg font-semibold mb-4">Your Name</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-accent/20 focus:border-accent outline-none text-foreground"
              placeholder="Enter your name"
              required
            />
          </div>

          <div>
            <label className="block text-lg font-semibold mb-4">Select Your Plan</label>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Personal Plan */}
              <button
                type="button"
                onClick={() => setSelectedPlan('personal')}
                className={`p-6 rounded-xl border-2 transition-all text-left ${
                  selectedPlan === 'personal'
                    ? 'border-accent bg-secondary shadow-lg shadow-accent/20'
                    : 'border-secondary hover:border-accent/50 bg-card'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-accent">Personal Plan</h3>
                  <div className={`w-6 h-6 rounded-full border-2 ${
                    selectedPlan === 'personal'
                      ? 'border-accent bg-accent'
                      : 'border-foreground/30'
                  }`}>
                    {selectedPlan === 'personal' && (
                      <div className="w-full h-full flex items-center justify-center text-primary text-sm">✓</div>
                    )}
                  </div>
                </div>
                <p className="text-foreground/80">
                  Trade independently and track your own portfolio performance
                </p>
                <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                  <li>✓ Individual portfolio</li>
                  <li>✓ Personal trading history</li>
                  <li>✓ Track your gains/losses</li>
                </ul>
              </button>

              {/* Family Plan */}
              <button
                type="button"
                onClick={() => setSelectedPlan('family')}
                className={`p-6 rounded-xl border-2 transition-all text-left ${
                  selectedPlan === 'family'
                    ? 'border-accent bg-secondary shadow-lg shadow-accent/20'
                    : 'border-secondary hover:border-accent/50 bg-card'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-2xl font-bold text-accent">Family Plan</h3>
                  <div className={`w-6 h-6 rounded-full border-2 ${
                    selectedPlan === 'family'
                      ? 'border-accent bg-accent'
                      : 'border-foreground/30'
                  }`}>
                    {selectedPlan === 'family' && (
                      <div className="w-full h-full flex items-center justify-center text-primary text-sm">✓</div>
                    )}
                  </div>
                </div>
                <p className="text-foreground/80">
                  Compete with family members and see who's the best trader
                </p>
                <ul className="mt-4 space-y-2 text-sm text-foreground/70">
                  <li>✓ Family leaderboard</li>
                  <li>✓ Compare portfolios</li>
                  <li>✓ Friendly competition</li>
                </ul>
              </button>
            </div>
          </div>

          {selectedPlan === 'family' && (
            <div>
              <label className="block text-lg font-semibold mb-4">Family Name</label>
              <input
                type="text"
                value={familyName}
                onChange={(e) => setFamilyName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-accent/20 focus:border-accent outline-none text-foreground"
                placeholder="e.g., The Smiths"
                required={selectedPlan === 'family'}
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 bg-accent hover:bg-accent/90 text-primary font-bold rounded-lg text-xl transition-colors"
          >
            Start Trading
          </button>
        </form>
      </div>
    </div>
  );
}
