import { useState } from 'react';
import { ShoppingBag, Sword, Shield, Zap, Loader2, CheckCircle2 } from 'lucide-react';
import { useGameToken } from '../hooks/useGameToken';

const SHOP_ITEMS = [
  { id: 1, name: 'Power Sword', cost: 50, icon: Sword, description: '+20 Attack' },
  { id: 2, name: 'Magic Shield', cost: 75, icon: Shield, description: '+30 Defense' },
  { id: 3, name: 'Speed Boost', cost: 100, icon: Zap, description: '+50% Speed' },
];

export default function GameShop({ balance, onPurchase }) {
  const [purchasing, setPurchasing] = useState(null);
  const [purchased, setPurchased] = useState(null);
  const { burnTokens } = useGameToken();

  const handlePurchase = async (item) => {
    if (parseFloat(balance) < item.cost) {
      alert('Insufficient balance!');
      return;
    }

    setPurchasing(item.id);
    try {
      await burnTokens(item.cost.toString());
      setPurchased(item.id);
      onPurchase();
      setTimeout(() => setPurchased(null), 3000);
    } catch (error) {
      console.error('Purchase failed:', error);
    } finally {
      setPurchasing(null);
    }
  };

  return (
    <div className="p-4 sm:p-6 rounded-lg bg-surface/50 border border-white/10 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-semibold">Game Shop</h2>
          <p className="text-xs sm:text-sm text-white/60">Purchase items with your tokens</p>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4">
        {SHOP_ITEMS.map((item) => (
          <ShopItem
            key={item.id}
            item={item}
            onPurchase={handlePurchase}
            purchasing={purchasing === item.id}
            purchased={purchased === item.id}
            canAfford={parseFloat(balance) >= item.cost}
          />
        ))}
      </div>
    </div>
  );
}

function ShopItem({ item, onPurchase, purchasing, purchased, canAfford }) {
  const Icon = item.icon;

  return (
    <div className="p-3 sm:p-4 rounded-md bg-bg/50 border border-white/5 transition-smooth hover:border-primary/30">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center flex-shrink-0">
            <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-semibold truncate">{item.name}</h3>
            <p className="text-xs text-white/60">{item.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <span className="text-sm sm:text-base text-primary font-semibold whitespace-nowrap">
            {item.cost} GTK
          </span>
          <button
            onClick={() => onPurchase(item)}
            disabled={purchasing || purchased || !canAfford}
            className="px-3 sm:px-4 py-2 rounded-md bg-gradient-to-r from-primary to-accent text-bg font-semibold transition-smooth hover:shadow-card disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-xs sm:text-sm whitespace-nowrap"
          >
            {purchasing ? (
              <>
                <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" />
                <span className="hidden sm:inline">Buying...</span>
              </>
            ) : purchased ? (
              <>
                <CheckCircle2 className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="hidden sm:inline">Owned</span>
              </>
            ) : (
              'Buy'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}