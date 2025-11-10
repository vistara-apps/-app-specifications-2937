import { Sparkles, Coins, ShoppingBag, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <div className="text-center py-12 sm:py-20 px-4">
      <div className="inline-block mb-6 sm:mb-8">
        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-primary via-accent to-primary animate-pulse flex items-center justify-center shadow-card">
          <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-bg" />
        </div>
      </div>

      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
        Welcome to GameDApp
      </h1>
      
      <p className="text-base sm:text-lg md:text-xl text-white/80 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
        A blockchain-powered gaming platform with tokenized economy on Binance Smart Chain
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto mb-8 sm:mb-12">
        <FeatureCard
          icon={<Coins className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Earn Tokens"
          description="Complete challenges and claim rewards"
        />
        <FeatureCard
          icon={<ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Buy Items"
          description="Purchase upgrades with your tokens"
        />
        <FeatureCard
          icon={<Zap className="w-6 h-6 sm:w-8 sm:h-8" />}
          title="Low Fees"
          description="Fast transactions on BSC network"
        />
      </div>

      <div className="inline-block px-6 sm:px-8 py-3 sm:py-4 rounded-lg bg-gradient-to-r from-primary to-accent text-bg font-semibold text-base sm:text-lg shadow-card animate-pulse">
        Connect your wallet to start playing
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="p-4 sm:p-6 rounded-lg bg-surface/50 border border-white/10 backdrop-blur-sm transition-smooth hover:border-primary/50 hover:shadow-card">
      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mx-auto mb-3 sm:mb-4 text-primary">
        {icon}
      </div>
      <h3 className="text-base sm:text-lg font-semibold mb-2">{title}</h3>
      <p className="text-xs sm:text-sm text-white/60">{description}</p>
    </div>
  );
}