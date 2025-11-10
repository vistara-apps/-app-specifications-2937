import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Gamepad2, Coins } from 'lucide-react';

export default function Header({ balance }) {
  return (
    <header className="border-b border-white/10 backdrop-blur-sm bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-card">
              <Gamepad2 className="w-5 h-5 sm:w-6 sm:h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                GameDApp
              </h1>
              <p className="text-xs sm:text-sm text-white/60">BSC Gaming Platform</p>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
            {balance !== null && (
              <div className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-md bg-surface border border-primary/20">
                <Coins className="w-4 h-4 text-primary" />
                <span className="text-sm sm:text-base font-semibold text-primary">
                  {parseFloat(balance).toFixed(2)} GTK
                </span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}