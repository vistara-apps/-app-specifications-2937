import { TrendingUp, Users, Coins } from 'lucide-react';

export default function TokenStats({ balance }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      <StatCard
        icon={<Coins className="w-5 h-5 sm:w-6 sm:h-6" />}
        label="Your Balance"
        value={`${parseFloat(balance || 0).toFixed(2)} GTK`}
        trend="+12.5%"
      />
      <StatCard
        icon={<TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" />}
        label="Token Value"
        value="$0.15"
        trend="+8.3%"
      />
      <StatCard
        icon={<Users className="w-5 h-5 sm:w-6 sm:h-6" />}
        label="Active Players"
        value="1,234"
        trend="+23.1%"
      />
    </div>
  );
}

function StatCard({ icon, label, value, trend }) {
  return (
    <div className="p-4 sm:p-6 rounded-lg bg-surface/50 border border-white/10 backdrop-blur-sm transition-smooth hover:border-primary/30 hover:shadow-card">
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-primary">
          {icon}
        </div>
        <span className="text-xs sm:text-sm text-green-400 font-semibold">{trend}</span>
      </div>
      <p className="text-xs sm:text-sm text-white/60 mb-1">{label}</p>
      <p className="text-xl sm:text-2xl font-bold">{value}</p>
    </div>
  );
}