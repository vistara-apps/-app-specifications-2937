import { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import Hero from './components/Hero';
import TokenStats from './components/TokenStats';
import GameShop from './components/GameShop';
import ClaimRewards from './components/ClaimRewards';
import CosmicBackground from './components/CosmicBackground';
import { useGameToken } from './hooks/useGameToken';

function App() {
  const { isConnected } = useAccount();
  const { balance, refreshBalance } = useGameToken();

  return (
    <div className="min-h-screen relative overflow-hidden">
      <CosmicBackground />
      
      <div className="relative z-10">
        <Header balance={balance} />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6 sm:space-y-8">
          {!isConnected ? (
            <Hero />
          ) : (
            <>
              <TokenStats balance={balance} />
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ClaimRewards onClaim={refreshBalance} />
                <GameShop balance={balance} onPurchase={refreshBalance} />
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;