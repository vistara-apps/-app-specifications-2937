import { useState } from 'react';
import { Gift, Loader2, CheckCircle2 } from 'lucide-react';
import { useGameToken } from '../hooks/useGameToken';

export default function ClaimRewards({ onClaim }) {
  const [claiming, setClaiming] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const { mintTokens } = useGameToken();

  const handleClaim = async () => {
    setClaiming(true);
    try {
      await mintTokens('100');
      setClaimed(true);
      onClaim();
      setTimeout(() => setClaimed(false), 3000);
    } catch (error) {
      console.error('Claim failed:', error);
    } finally {
      setClaiming(false);
    }
  };

  return (
    <div className="p-4 sm:p-6 rounded-lg bg-surface/50 border border-white/10 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-4 sm:mb-6">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
          <Gift className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
        </div>
        <div>
          <h2 className="text-lg sm:text-xl font-semibold">Claim Rewards</h2>
          <p className="text-xs sm:text-sm text-white/60">Earn tokens for your achievements</p>
        </div>
      </div>

      <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
        <RewardItem title="Daily Login" amount="50 GTK" completed />
        <RewardItem title="Complete Quest" amount="100 GTK" completed />
        <RewardItem title="Win 3 Matches" amount="150 GTK" />
      </div>

      <button
        onClick={handleClaim}
        disabled={claiming || claimed}
        className="w-full py-3 sm:py-4 rounded-md bg-gradient-to-r from-primary to-accent text-bg font-semibold transition-smooth hover:shadow-card disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
      >
        {claiming ? (
          <>
            <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
            Claiming...
          </>
        ) : claimed ? (
          <>
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5" />
            Claimed!
          </>
        ) : (
          <>
            <Gift className="w-4 h-4 sm:w-5 sm:h-5" />
            Claim 100 GTK
          </>
        )}
      </button>
    </div>
  );
}

function RewardItem({ title, amount, completed }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-md bg-bg/50 border border-white/5">
      <div className="flex items-center gap-3">
        <div className={`w-2 h-2 rounded-full ${completed ? 'bg-green-400' : 'bg-white/20'}`} />
        <span className="text-sm sm:text-base">{title}</span>
      </div>
      <span className="text-xs sm:text-sm text-primary font-semibold">{amount}</span>
    </div>
  );
}