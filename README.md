# Trading Game

A fun and interactive stock trading simulation game where you can play solo or compete with your family!

## Features

- **$100,000 Starting Portfolio**: Begin your trading journey with $100k in virtual cash
- **Personal Plan**: Trade independently and track your own performance
- **Family Plan**: Compete with family members on a shared leaderboard
- **Real-time Stock Updates**: Stock prices update every 5 seconds for a dynamic trading experience
- **10+ Stocks**: Trade popular stocks like AAPL, GOOGL, MSFT, AMZN, TSLA, and more
- **Dark Navy Theme**: Beautiful dark navy UI with amber/gold accent colors
- **Portfolio Tracking**: View your positions, gains/losses, and transaction history
- **Responsive Design**: Works great on desktop and mobile devices

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to start playing!

## How to Play

1. **Choose Your Plan**: Select between Personal or Family plan
2. **Enter Your Name**: Create your trader profile
3. **Start Trading**: You'll start with $100,000 in cash
4. **Buy Stocks**: Click "Buy" on any stock and enter the number of shares
5. **Sell Stocks**: Click "Sell" to liquidate your positions
6. **Track Performance**: Monitor your portfolio value and gains/losses
7. **Compete** (Family Plan): See how you rank against family members

## Technology Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe code
- **Tailwind CSS v4** - Styling with custom dark navy theme
- **Local Storage** - Data persistence across sessions

## Color Scheme

- Primary: Dark Navy (#0a1929)
- Secondary: Medium Navy (#1e3a5f)
- Accent: Amber/Gold (#f59e0b)
- Success: Green (#10b981)
- Danger: Red (#ef4444)

## Project Structure

```
├── app/              # Next.js app directory
├── components/       # React components
├── lib/             # Utilities and business logic
│   ├── types.ts     # TypeScript interfaces
│   ├── stockData.ts # Stock data and price updates
│   ├── portfolio.ts # Portfolio management functions
│   └── GameContext.tsx # React context for state management
└── public/          # Static assets
```

## Build for Production

```bash
npm run build
npm start
```

## Reset Your Game

Click the "Reset Game" button in the top-right corner to start fresh with a new $100,000 portfolio.
