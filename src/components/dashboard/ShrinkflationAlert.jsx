import React from 'react';
import { AlertCircle, TrendingUp } from 'lucide-react';

export default function ShrinkflationAlert({ items = [] }) {
  // Filter for items that have increased in price by more than 10%
  const alerts = items.filter(item => item.change > 10);

  if (alerts.length === 0) {
    return (
      <div className="p-4 bg-white/5 border border-white/5 rounded-xl text-center">
        <p className="text-xs text-zinc-500 uppercase font-bold mb-1 italic">No Surges Detected</p>
        <p className="text-sm text-zinc-400">Prices are stable across tracked items.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 max-h-[200px] overflow-y-auto pr-2 custom-scrollbar">
      {alerts.map((item, idx) => (
        <div 
          key={idx} 
          className="flex items-start gap-3 p-3 bg-danger/10 border border-danger/20 rounded-xl animate-in fade-in slide-in-from-right-2"
        >
          <div className="mt-0.5 p-1 bg-danger/20 rounded-full">
            <AlertCircle className="text-danger" size={14} />
          </div>
          <div>
            <p className="text-sm font-bold text-zinc-200 leading-none mb-1">{item.name}</p>
            <div className="flex items-center gap-1.5">
              <TrendingUp size={12} className="text-danger" />
              <p className="text-xs font-mono font-bold text-danger">
                +{item.change.toFixed(1)}% surge
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}