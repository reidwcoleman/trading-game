import type { Metadata } from "next";
import "./globals.css";
import { GameProvider } from "@/lib/GameContext";

export const metadata: Metadata = {
  title: "Trading Game - Build Your Portfolio",
  description: "Play solo or with family. Start with $100k and trade your way to success!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <GameProvider>
          {children}
        </GameProvider>
      </body>
    </html>
  );
}
